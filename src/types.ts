export type Color = 'red' | 'blue' | 'green' | 'yellow' | 'purple' | 'none';
export type Skin = 'classic' | 'neon' | 'vapor';
export type GameState = 'menu' | 'playing' | 'gameover' | 'levelwin' | 'tutorial';

export interface CubeCell {
  color: Color;
  targetColor: Color;
  filled: boolean;
}

export interface SkyObject {
  id: number;
  color: Color;
  lane: number; // -1 (left), 0 (center), 1 (right)
  distance: number; // distance from player top-down view
  type: 'ring' | 'magnet' | 'slowmo';
}

export interface ParachuteState {
  lane: number; // -1 to 1 (float for smooth movement)
  targetLane: number;
  velocity: number;
  altitude: number;
}

export interface VisualSound {
  id: number;
  text: string;
  x: number;
  y: number;
}

export interface Particle {
  id: number;
  x: number;
  y: number;
  color: string;
  velocity: { x: number; y: number };
  life: number;
}

export interface PlayerStats {
  score: number;
  bestScore: number;
  coins: number;
  combo: number;
  multiplier: number;
}
