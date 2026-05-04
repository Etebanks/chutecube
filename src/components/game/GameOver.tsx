import React from 'react';
import { motion } from 'motion/react';
import { RotateCcw, Trophy, Home, Share2 } from 'lucide-react';
import { StatCapsule } from '../ui/StatCapsule';

interface GameOverProps {
  score: number;
  bestScore: number;
  onRestart: () => void;
  onHome: () => void;
}

export function GameOver({ score, bestScore, onRestart, onHome }: GameOverProps) {
  const isNewBest = score > 0 && score >= bestScore;

  const handleShare = async () => {
    const text = `I just scored ${score} in ChuteCube! Can you beat my high score? #ChuteCube #Game`;
    try {
      if (navigator.share) {
        await navigator.share({
          title: 'ChuteCube Result',
          text: text,
          url: window.location.href,
        });
      } else {
        await navigator.clipboard.writeText(text);
        alert('Score copied to clipboard!');
      }
    } catch (err) {
      console.error('Share failed:', err);
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-black/80 backdrop-blur-md"
    >
      <div className="w-full max-w-sm bg-zinc-900 border border-white/10 rounded-[3rem] p-8 text-center shadow-3xl">
        <div className="mb-8">
          {isNewBest ? (
            <motion.div 
              animate={{ rotate: [0, -10, 10, -10, 0] }}
              transition={{ repeat: Infinity, duration: 2 }}
              className="w-20 h-20 bg-yellow-400 rounded-full mx-auto flex items-center justify-center shadow-2xl shadow-yellow-500/30"
            >
              <Trophy className="w-10 h-10 text-black" />
            </motion.div>
          ) : (
            <div className="text-zinc-500 font-extrabold text-6xl italic italic uppercase tracking-tighter opacity-20">
              END
            </div>
          )}
        </div>

        <h2 className="text-4xl font-black mb-1 uppercase tracking-tighter italic">
          {isNewBest ? 'New Record!' : 'Game Over'}
        </h2>
        <p className="text-zinc-500 mb-8 font-bold uppercase tracking-[0.2em] text-[10px]">
          Session Analysis Complete
        </p>

        <div className="grid grid-cols-2 gap-4 mb-10">
          <StatCapsule label="Score" value={score} color="text-orange-500" />
          <StatCapsule label="Best" value={bestScore} color="text-yellow-500" />
        </div>

        <div className="flex flex-col gap-3">
          <button 
            onClick={onRestart}
            className="w-full py-5 bg-white text-black rounded-2xl font-black text-lg uppercase flex items-center justify-center gap-2 hover:bg-zinc-200 active:scale-95 transition-all"
          >
            <RotateCcw className="w-5 h-5" />
            Play Again
          </button>

          <button 
            onClick={handleShare}
            className="w-full py-4 border border-white/20 text-white rounded-2xl font-black text-sm uppercase flex items-center justify-center gap-2 hover:bg-white/5 active:scale-95 transition-all"
          >
            <Share2 className="w-4 h-4 text-orange-500" />
            Share Result
          </button>
          
          <button 
            onClick={onHome}
            className="w-full py-4 bg-zinc-800 text-white rounded-2xl font-black text-sm uppercase flex items-center justify-center gap-2 hover:bg-zinc-700 active:scale-95 transition-all"
          >
            <Home className="w-4 h-4" />
            Exit to Lobby
          </button>
        </div>
      </div>
    </motion.div>
  );
}
