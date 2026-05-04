import React, { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Play, Gamepad2, Coins, Home, ShoppingBag, BarChart3, 
  ArrowLeft, Volume2, VolumeX, Gift, Zap as ZapIcon, Info, Shield
} from 'lucide-react';

// --- Types & Constants ---
import { Color, Skin, GameState } from './types';
import { COLORS, SKIN_METADATA, COLOR_MAP } from './constants';

// --- Components ---
import { SkyWorld } from './components/game/SkyWorld';
import { CubeHUD } from './components/game/CubeHUD';
import { GameOver } from './components/game/GameOver';
import { StatCapsule } from './components/ui/StatCapsule';
import { TutorialOverlay } from './components/game/TutorialOverlay';

// --- Hooks ---
import { useSkyEngine } from './hooks/useSkyEngine';
import { useCubeState } from './hooks/useCubeState';
import { useVisualSounds } from './hooks/useVisualSounds';
import { useParticles } from './hooks/useParticles';

export default function App() {
  const [gameState, setGameState] = useState<GameState>('menu');
  const [activeTab, setActiveTab] = useState<'home' | 'shop' | 'leaderboard'>('home');
  const [score, setScore] = useState(0);
  const [bestScore, setBestScore] = useState(0);
  const [coins, setCoins] = useState(100);
  const [currentSkin, setCurrentSkin] = useState<Skin>('classic');
  const [combo, setCombo] = useState(0);
  const [soundEnabled, setSoundEnabled] = useState(true);

  const { visualSounds, triggerVisualSound } = useVisualSounds(soundEnabled);
  const { particles, spawnParticles } = useParticles();

  // Powerups State
  const [magnetActive, setMagnetActive] = useState(false);
  const [slowTimeActive, setSlowTimeActive] = useState(false);

  const { grid, addColor, checkCompletion, resetCube, rotateFace } = useCubeState();

  const handleCapture = useCallback((color: Color) => {
    addColor(color);
    setScore(s => s + 10 * (1 + Math.floor(combo / 5)));
    setCombo(c => c + 1);
    triggerVisualSound('CAPTURED!', 50, 80);
    spawnParticles(50, 80, COLOR_MAP[color]);
    
    // Check if level completed (MVP: full face)
    const { rowsCompleted, fullFace } = checkCompletion();
    if (fullFace) {
       setGameState('levelwin');
       setCoins(c => c + 500);
       triggerVisualSound('STABILIZED!', 50, 50);
       spawnParticles(50, 50, '#06b6d4', 30);
       if (score > bestScore) setBestScore(score);
    }
  }, [addColor, combo, checkCompletion, triggerVisualSound, spawnParticles]);

  const handleMiss = useCallback(() => {
    setCombo(0);
    triggerVisualSound('MISS!', 50, 80);
    spawnParticles(50, 80, '#ef4444', 15);
  }, [triggerVisualSound, spawnParticles]);

  const handlePowerup = useCallback((type: 'magnet' | 'slowmo') => {
    if (type === 'magnet') setMagnetActive(true);
    if (type === 'slowmo') setSlowTimeActive(true);
    setTimeout(() => {
       setMagnetActive(false);
       setSlowTimeActive(false);
    }, 5000);
  }, []);

  const handleGameOver = useCallback(() => {
    setGameState('gameover');
    if (score > bestScore) setBestScore(score);
  }, [score, bestScore]);

  const { objects, speed, parachute, moveLeft, moveRight, reset: resetEngine } = useSkyEngine({
    gameState,
    onCapture: handleCapture,
    onPowerup: handlePowerup,
    onMiss: handleMiss,
    onGameOver: handleGameOver
  });

  // Inputs
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (gameState !== 'playing' && gameState !== 'tutorial') return;
      if (e.key === 'ArrowLeft') moveLeft();
      if (e.key === 'ArrowRight') moveRight();
      if (e.key.toLowerCase() === 'q') rotateFace('ccw');
      if (e.key.toLowerCase() === 'e') rotateFace('cw');
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [gameState, moveLeft, moveRight]);

  const startGame = () => {
    setGameState('playing');
    setScore(0);
    setCombo(0);
    resetCube();
    resetEngine();
  };

  const renderLobby = () => (
    <div className="w-full max-w-md mx-auto h-full flex flex-col pt-8 pb-32">
       <div className="flex justify-between items-center mb-10 px-6">
          <div className="flex items-center gap-2 bg-white/5 border border-white/10 px-3 py-1.5 rounded-full">
             <Coins className="w-4 h-4 text-yellow-500" />
             <span className="font-bold tabular-nums text-sm">{coins}</span>
          </div>
          <button onClick={() => setSoundEnabled(!soundEnabled)} className="p-2 bg-white/5 border border-white/10 rounded-full">
            {soundEnabled ? <Volume2 className="w-5 h-5 text-white" /> : <VolumeX className="w-5 h-5 text-zinc-600" />}
          </button>
       </div>

       {activeTab === 'home' && (
         <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="flex-1 flex flex-col items-center px-6 text-center">
            <h1 className="text-7xl font-black mb-2 tracking-tighter">CHUTE<br/><span className="text-orange-500">CUBE</span></h1>
            <p className="text-zinc-500 font-bold uppercase tracking-[0.3em] text-[10px] mb-8 italic">Sky Ascent Protocol</p>
            
            <div className="w-full bg-cyan-500/5 border border-cyan-500/20 rounded-3xl p-6 mb-8 text-left">
              <div className="flex items-center gap-3 mb-3 text-cyan-500">
                <Info className="w-4 h-4" />
                <span className="text-[10px] font-black uppercase tracking-widest">Mission Intel</span>
              </div>
              <p className="text-[11px] text-zinc-400 font-medium leading-relaxed">
                Ascend the sky. Capture energy nodes to build your Core Cube. Rotate the grid with Q/E to choose where colors land. Complete the face to stabilize.
              </p>
            </div>

            <button 
              onClick={startGame}
              className="w-full py-8 bg-orange-600 hover:bg-orange-500 rounded-[3rem] font-black text-2xl mb-4 flex items-center justify-center gap-4 transition-all active:scale-95 shadow-2xl shadow-orange-600/20"
            >
              <Play className="w-8 h-8 fill-current" />
              START ASCENT
            </button>

            <button 
              onClick={() => setGameState('tutorial')}
              className="w-full py-4 bg-zinc-800 hover:bg-zinc-700 rounded-3xl font-black text-sm mb-8 flex items-center justify-center gap-2 transition-all active:scale-95 border border-white/5"
            >
              HOW TO PLAY
            </button>

            <div className="grid grid-cols-2 gap-4 w-full">
               <div className="bg-white/5 border border-white/10 rounded-3xl p-4">
                  <div className="text-[8px] text-zinc-500 uppercase font-black mb-1">Max Altitude</div>
                  <div className="text-2xl font-black">{Math.floor(bestScore / 10)}m</div>
               </div>
               <div className="bg-white/5 border border-white/10 rounded-3xl p-4">
                  <div className="text-[8px] text-zinc-500 uppercase font-black mb-1">Total Runs</div>
                  <div className="text-2xl font-black">12</div>
               </div>
            </div>
         </motion.div>
       )}

       {activeTab === 'shop' && (
         <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex-1 px-6">
            <h2 className="text-3xl font-black mb-6 uppercase italic">The Locker</h2>
            <div className="space-y-4">
               {Object.entries(SKIN_METADATA).map(([id, meta]) => (
                  <div key={id} className="bg-white/5 border border-white/10 p-4 rounded-3xl flex items-center justify-between">
                     <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-2xl bg-zinc-800" />
                        <div>
                           <div className="font-black italic">{meta.name}</div>
                           <div className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest">{meta.price} Coins</div>
                        </div>
                     </div>
                     <button className="px-6 py-2 bg-zinc-800 rounded-full font-black text-xs uppercase">Unlock</button>
                  </div>
               ))}
            </div>
         </motion.div>
       )}

       {activeTab === 'leaderboard' && (
         <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex-1 px-6">
            <h2 className="text-3xl font-black mb-6 uppercase italic">Top Pilots</h2>
            <div className="bg-white/5 border border-white/10 rounded-[2.5rem] overflow-hidden">
               {[
                 { name: 'SkyHigh', score: 12500 },
                 { name: 'Cloud9', score: 10200 },
                 { name: 'DriftMaster', score: 8500 },
                 { name: 'You', score: bestScore, highlight: true }
               ].map((entry, i) => (
                  <div key={i} className={`flex items-center justify-between p-6 border-b border-white/5 ${entry.highlight ? 'bg-orange-500/10' : ''}`}>
                     <div className="flex items-center gap-4">
                        <span className="font-black text-zinc-500 italic">#0{i+1}</span>
                        <span className="font-black">{entry.name}</span>
                     </div>
                     <span className="font-black tabular-nums">{entry.score}</span>
                  </div>
               ))}
            </div>
         </motion.div>
       )}
    </div>
  );

  return (
    <div className="min-h-screen bg-black text-white font-sans selection:bg-orange-500 selection:text-white">
      {/* Visual Sound Effects Layer */}
      <AnimatePresence>
        {visualSounds.map(s => (
          <motion.div
            key={s.id}
            initial={{ opacity: 0, scale: 0.5, y: 0 }}
            animate={{ opacity: 1, scale: 1.5, y: -20 }}
            exit={{ opacity: 0, scale: 2, y: -40 }}
            className="fixed pointer-events-none z-[100] font-black text-orange-500 italic uppercase tracking-tighter text-2xl"
            style={{ left: `${s.x}%`, top: `${s.y}%` }}
          >
            {s.text}
          </motion.div>
        ))}
      </AnimatePresence>

      {/* Particles Layer */}
      <div className="fixed inset-0 pointer-events-none z-[90] overflow-hidden">
        {particles.map(p => (
          <div
            key={p.id}
            className="absolute w-1 h-1 rounded-full"
            style={{
              left: `${p.x}%`,
              top: `${p.y}%`,
              backgroundColor: p.color,
              opacity: p.life,
              transform: `scale(${p.life * 2})`
            }}
          />
        ))}
      </div>

      <AnimatePresence mode="wait">
        {gameState === 'menu' && (
          <motion.div key="menu" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-10 bg-zinc-950">
            {renderLobby()}
            
            {/* Tabs Bar */}
            <div className="fixed bottom-0 left-0 right-0 p-6 z-20">
              <div className="max-w-md mx-auto bg-zinc-900/80 backdrop-blur-xl border border-white/10 rounded-[2.5rem] p-2 flex">
                {(['home', 'shop', 'leaderboard'] as const).map(tab => (
                  <button 
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`flex-1 flex flex-col items-center justify-center p-4 rounded-[2rem] transition-all
                      ${activeTab === tab ? 'bg-white text-black translate-y-[-4px] shadow-lg' : 'text-zinc-500'}
                    `}
                  >
                    {tab === 'home' && <Home className="w-5 h-5" />}
                    {tab === 'shop' && <ShoppingBag className="w-5 h-5" />}
                    {tab === 'leaderboard' && <BarChart3 className="w-5 h-5" />}
                    <span className="text-[7px] font-black uppercase tracking-widest mt-1">{tab}</span>
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {gameState === 'playing' && (
          <motion.div key="playing" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="fixed inset-0 z-0">
            {/* 3D Gameplay World */}
            <SkyWorld objects={objects} player={parachute} skin={currentSkin} />

            {/* HUD Overlay - Moved to Bottom */}
            <div className="absolute bottom-10 left-6 right-6 flex justify-between items-end pointer-events-none">
              <CubeHUD grid={grid} score={score} combo={combo} speed={speed} onRotate={rotateFace} />
              
              <div className="flex flex-col gap-2">
                 <div className="bg-zinc-900/80 backdrop-blur-md px-4 py-2 rounded-full border border-white/10 font-black text-xs text-orange-500 flex items-center gap-2">
                    <ZapIcon className="w-3 h-3 fill-current" />
                    {Math.floor(parachute.altitude)}m
                 </div>
              </div>
            </div>

            {/* Mobile Touch Zones */}
            <div className="absolute inset-0 z-10 flex select-none">
              <div className="w-1/2 h-full" onClick={moveLeft} />
              <div className="w-1/2 h-full" onClick={moveRight} />
            </div>
          </motion.div>
        )}

        {gameState === 'gameover' && (
          <GameOver 
            score={score} 
            bestScore={bestScore} 
            onRestart={startGame} 
            onHome={() => setGameState('menu')} 
          />
        )}

        {gameState === 'levelwin' && (
          <motion.div key="levelwin" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-cyan-950/80 backdrop-blur-xl">
             <div className="w-32 h-32 bg-cyan-500 rounded-full flex items-center justify-center mb-8 shadow-[0_0_50px_#06b6d4]">
               <Shield className="w-16 h-16 text-white" />
             </div>
             <h2 className="text-6xl font-black italic tracking-tighter mb-4">CUBE STABILIZED</h2>
             <div className="text-4xl font-black text-cyan-400">+500 COINS</div>
             <button onClick={() => setGameState('menu')} className="mt-12 px-12 py-4 bg-white text-black font-black rounded-full">RETURN TO BASE</button>
          </motion.div>
        )}

        {gameState === 'tutorial' && (
          <TutorialOverlay onComplete={startGame} />
        )}
      </AnimatePresence>
    </div>
  );
}
