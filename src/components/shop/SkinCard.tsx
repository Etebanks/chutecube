import React from 'react';
import { motion } from 'motion/react';
import { Lock, Check, Coins } from 'lucide-react';
import { Skin } from '../../types';
import { SKIN_METADATA } from '../../constants';

interface SkinCardProps {
  skinId: Skin;
  isUnlocked: boolean;
  isSelected: boolean;
  coins: number;
  onSelect: (id: Skin) => void;
  onUnlock: (id: Skin) => void;
  key?: React.Key;
}

export function SkinCard({ skinId, isUnlocked, isSelected, coins, onSelect, onUnlock }: SkinCardProps) {
  const meta = SKIN_METADATA[skinId];
  const canAfford = coins >= meta.price;

  return (
    <motion.div 
      whileHover={{ y: -5 }}
      className={`relative p-6 rounded-[2.5rem] border ${
        isSelected 
          ? 'bg-white border-white text-black' 
          : 'bg-zinc-900/50 border-white/10 text-white'
      } transition-colors overflow-hidden group`}
    >
      <div className="flex justify-between items-start mb-6">
        <div>
          <h3 className="font-black text-lg uppercase leading-none mb-1">{meta.name}</h3>
          <p className={`text-[10px] font-bold uppercase tracking-widest ${isSelected ? 'text-black/60' : 'text-zinc-500'}`}>
            {isUnlocked ? (isSelected ? 'Active' : 'Equipable') : `Price: ${meta.price}`}
          </p>
        </div>
        {isUnlocked ? (
          <Check className={`w-5 h-5 ${isSelected ? 'text-black' : 'text-green-500'}`} />
        ) : (
          <Lock className="w-4 h-4 text-zinc-600" />
        )}
      </div>

      <div className="flex items-center justify-center py-4">
        <div 
          className="w-16 h-16 rounded-2xl shadow-2xl transition-transform group-hover:scale-110"
          style={{ backgroundColor: meta.color }}
        />
      </div>

      <div className="mt-6">
        {isUnlocked ? (
          <button
            onClick={() => onSelect(skinId)}
            className={`w-full py-3 rounded-2xl font-black text-xs uppercase transition-all ${
              isSelected 
                ? 'bg-black text-white hover:bg-zinc-800' 
                : 'bg-white/10 text-white hover:bg-white/20'
            }`}
          >
            {isSelected ? 'Equipped' : 'Select'}
          </button>
        ) : (
          <button
            disabled={!canAfford}
            onClick={() => onUnlock(skinId)}
            className={`w-full py-3 rounded-2xl font-black text-xs uppercase transition-all flex items-center justify-center gap-2 ${
              canAfford 
                ? 'bg-orange-500 text-black hover:bg-orange-400' 
                : 'bg-zinc-800 text-zinc-600 cursor-not-allowed'
            }`}
          >
            <Coins className="w-4 h-4" />
            Unlock
          </button>
        )}
      </div>
    </motion.div>
  );
}
