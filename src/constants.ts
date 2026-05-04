import { Color, Skin } from './types';

export const COLORS: Color[] = ['red', 'blue', 'green', 'yellow', 'purple'];
export const LANES = [-1, 0, 1];
export const INITIAL_SPEED = 0.05;
export const SPEED_INCREMENT = 0.005;
export const MAX_SPEED = 0.5;

export const SKIN_METADATA: Record<Skin, { name: string, price: number, color: string }> = {
  classic: { name: 'Standard Issue', price: 0, color: '#f97316' },
  neon: { name: 'Cyber Glide', price: 1000, color: '#06b6d4' },
  vapor: { name: 'Aesthetic Wave', price: 2500, color: '#fda4af' },
};

export const COLOR_CLASSES: Record<Color, string> = {
  red: 'bg-red-500 shadow-red-500/50',
  blue: 'bg-blue-600 shadow-blue-500/50',
  green: 'bg-green-500 shadow-green-500/50',
  yellow: 'bg-yellow-400 shadow-yellow-400/50',
  purple: 'bg-purple-600 shadow-purple-500/50',
  none: 'bg-zinc-800 border-zinc-700'
};

export const COLOR_MAP: Record<Color, string> = {
  red: '#ef4444',
  blue: '#2563eb',
  green: '#22c55e',
  yellow: '#facc15',
  purple: '#9333ea',
  none: '#27272a'
};
