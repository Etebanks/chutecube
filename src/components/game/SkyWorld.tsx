import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { SkyObject, ParachuteState, Skin } from '../../types';
import { COLOR_CLASSES } from '../../constants';

interface SkyWorldProps {
  objects: SkyObject[];
  player: ParachuteState;
  skin: Skin;
}

export function SkyWorld({ objects, player, skin }: SkyWorldProps) {
  return (
    <div className="relative w-full h-[600px] bg-gradient-to-b from-sky-400 to-sky-200 overflow-hidden perspective-1000">
      {/* Horizon/Clouds layer */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-20 left-10 w-32 h-12 bg-white rounded-full blur-xl animate-pulse" />
        <div className="absolute top-60 right-20 w-48 h-16 bg-white rounded-full blur-2xl animate-pulse" />
      </div>

      {/* 3D Lanes markers */}
      <div className="absolute inset-0 flex justify-center pointer-events-none">
        {[-1, 0, 1].map(l => (
          <div key={l} className="w-[100px] h-full border-x border-white/10" style={{ transform: `rotateX(45deg) translateX(${l * 120}px)` }} />
        ))}
      </div>

      {/* Objects */}
      <AnimatePresence>
        {objects.map(obj => (
          <motion.div
            key={obj.id}
            initial={{ opacity: 0, scale: 0, z: -100 }}
            animate={{ 
              opacity: 1, 
              scale: (10 - obj.distance) / 2, 
              z: (10 - obj.distance) * 10,
              y: (10 - obj.distance) * 20 
            }}
            exit={{ opacity: 0, scale: 2 }}
            className={`absolute left-1/2 top-40 w-20 h-20 -ml-10 rounded-full flex items-center justify-center border-4 ${COLOR_CLASSES[obj.color]} shadow-lg`}
            style={{ 
              transform: `translateX(${obj.lane * 150}px)`,
              boxShadow: obj.type !== 'ring' ? '0 0 20px white' : '' 
            }}
          >
            {obj.type === 'ring' ? (
               <div className="w-12 h-12 rounded-full border-8 border-white/20" />
            ) : (
              <span className="text-white font-black text-2xl">{obj.type === 'magnet' ? '🧲' : '⏳'}</span>
            )}
          </motion.div>
        ))}
      </AnimatePresence>

      {/* Parachute Player */}
      <motion.div 
        animate={{ 
          x: player.lane * 150,
          rotate: (player.targetLane - player.lane) * 20
        }}
        className="absolute bottom-20 left-1/2 -ml-12 w-24 h-32 flex flex-col items-center"
      >
        {/* Parachute Canopy */}
        <div className={`w-24 h-12 rounded-t-full bg-orange-500 shadow-xl border-b-2 border-orange-600`} />
        {/* Ropes */}
        <div className="flex justify-between w-20 h-12 relative">
          <div className="w-0.5 h-full bg-white/40 rotate-12" />
          <div className="w-0.5 h-full bg-white/40 -rotate-12" />
        </div>
        {/* Player Box */}
        <div className="w-8 h-10 bg-zinc-800 rounded-lg flex items-center justify-center border border-white/20">
          <div className="w-4 h-4 rounded-full bg-pink-400" />
        </div>
      </motion.div>

      {/* Controls Overlay (Mobile Swipe) */}
      <div className="absolute inset-0 z-20" />
    </div>
  );
}
