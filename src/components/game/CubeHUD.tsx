import React from 'react';
import { motion } from 'motion/react';
import { Color, CubeCell } from '../../types';
import { COLOR_CLASSES } from '../../constants';

interface CubeHUDProps {
  grid: CubeCell[][];
  score: number;
  combo: number;
  speed: number;
}

export function CubeHUD({ grid, score, combo, speed, onRotate }: CubeHUDProps & { onRotate?: (dir: 'cw' | 'ccw') => void }) {
  return (
    <div className="flex flex-col gap-6 p-6 bg-zinc-900/80 backdrop-blur-md rounded-[2.5rem] border border-white/10 shadow-2xl relative">
      {/* Rotation Hints */}
      <div className="absolute -left-4 top-1/2 -translate-y-1/2 flex flex-col gap-10">
         <button onClick={() => onRotate?.('ccw')} className="w-10 h-10 bg-zinc-800 rounded-full border border-white/10 flex items-center justify-center font-black text-zinc-500 hover:text-white active:scale-90 transition-all pointer-events-auto">Q</button>
      </div>
      <div className="absolute -right-4 top-1/2 -translate-y-1/2 flex flex-col gap-10">
         <button onClick={() => onRotate?.('cw')} className="w-10 h-10 bg-zinc-800 rounded-full border border-white/10 flex items-center justify-center font-black text-zinc-500 hover:text-white active:scale-90 transition-all pointer-events-auto">E</button>
      </div>

      {/* 3x3 Grid Display */}
      <div className="grid grid-cols-3 gap-2 w-32 h-32 mx-auto">
        {grid.flat().map((cell, i) => (
          <motion.div
            key={i}
            initial={false}
            animate={{ 
              scale: cell.filled ? 1 : 0.9,
              borderColor: cell.filled && cell.color === cell.targetColor ? 'white' : 'transparent'
            }}
            className={`w-full h-full rounded-md border-2 transition-colors duration-300 ${COLOR_CLASSES[cell.filled ? cell.color : 'none']}`}
          >
            {!cell.filled && (
              <div className={`w-full h-full opacity-20 ${COLOR_CLASSES[cell.targetColor]} rounded-sm`} />
            )}
          </motion.div>
        ))}
      </div>

      <div className="flex justify-between items-end">
        <div className="flex flex-col">
          <span className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest">Score</span>
          <span className="text-3xl font-black tabular-nums">{score}</span>
        </div>
        
        {combo > 1 && (
          <motion.div 
            key={combo}
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-orange-500 text-black px-3 py-1 rounded-full font-black italic text-sm"
          >
            x{combo} COMBO
          </motion.div>
        )}
      </div>

      <div className="w-full h-1.5 bg-zinc-800 rounded-full overflow-hidden">
        <motion.div 
          animate={{ width: `${(speed / 0.5) * 100}%` }}
          className="h-full bg-cyan-500 shadow-[0_0_10px_#06b6d4]"
        />
      </div>
    </div>
  );
}
