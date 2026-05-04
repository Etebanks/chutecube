import React from 'react';
import { motion } from 'motion/react';
import { LucideIcon } from 'lucide-react';

interface StatCapsuleProps {
  label: string;
  value: string | number;
  icon?: LucideIcon;
  color?: string;
  className?: string;
}

export function StatCapsule({ label, value, icon: Icon, color = 'text-white', className = '' }: StatCapsuleProps) {
  return (
    <div className={`bg-zinc-900/90 px-4 py-2 rounded-2xl border border-white/10 shadow-lg flex items-center gap-3 ${className}`}>
      {Icon && (
        <div className={`p-1.5 rounded-lg bg-white/5 ${color}`}>
          <Icon className="w-4 h-4" />
        </div>
      )}
      <div>
        <div className="text-[8px] text-zinc-500 uppercase font-black tracking-widest leading-none mb-1">
          {label}
        </div>
        <div className={`text-lg font-black tabular-nums leading-none ${color}`}>
          {value}
        </div>
      </div>
    </div>
  );
}
