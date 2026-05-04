import { useState, useCallback, useRef, useEffect } from 'react';
import { Color, SkyObject, ParachuteState, GameState, PlayerStats, CubeCell } from '../types';
import { COLORS, INITIAL_SPEED, SPEED_INCREMENT, LANES } from '../constants';

interface EngineParams {
  gameState: GameState;
  onCapture: (color: Color) => void;
  onPowerup: (type: 'magnet' | 'slowmo') => void;
  onMiss: () => void;
  onGameOver: () => void;
}

export function useSkyEngine({ gameState, onCapture, onPowerup, onMiss, onGameOver }: EngineParams) {
  const [objects, setObjects] = useState<SkyObject[]>([]);
  const [speed, setSpeed] = useState(INITIAL_SPEED);
  const [parachute, setParachute] = useState<ParachuteState>({
    lane: 0,
    targetLane: 0,
    velocity: 0,
    altitude: 0
  });

  const requestRef = useRef<number | null>(null);
  const lastTimeRef = useRef<number>(0);
  const nextSpawnRef = useRef<number>(0);
  const objectIdRef = useRef<number>(0);

  const spawnObject = useCallback(() => {
    const lane = LANES[Math.floor(Math.random() * LANES.length)];
    const roll = Math.random();
    let type: SkyObject['type'] = 'ring';
    let color: Color = COLORS[Math.floor(Math.random() * COLORS.length)];

    if (roll > 0.95) type = 'magnet';
    else if (roll > 0.9) type = 'slowmo';

    const newObj: SkyObject = {
      id: objectIdRef.current++,
      color,
      lane,
      distance: 10, // starts 10 units away
      type
    };

    setObjects(prev => [...prev, newObj]);
  }, []);

  const moveLeft = () => setParachute(p => ({ ...p, targetLane: Math.max(-1, p.targetLane - 1) }));
  const moveRight = () => setParachute(p => ({ ...p, targetLane: Math.min(1, p.targetLane + 1) }));

  const update = useCallback((time: number) => {
    if (gameState !== 'playing') {
      lastTimeRef.current = time;
      requestRef.current = requestAnimationFrame(update);
      return;
    }

    const deltaTime = (time - lastTimeRef.current) / 1000;
    lastTimeRef.current = time;

    // Update Parachute Physics
    setParachute(p => {
      const laneDiff = p.targetLane - p.lane;
      const step = laneDiff * 10 * deltaTime; // Smooth drift
      return {
        ...p,
        lane: p.lane + step,
        altitude: p.altitude + speed * 100 * deltaTime
      };
    });

    // Speed scaling
    setSpeed(s => s + SPEED_INCREMENT * 0.01 * deltaTime);

    // Spawn Logic
    if (time > nextSpawnRef.current) {
      spawnObject();
      nextSpawnRef.current = time + (1000 / (1 + speed * 5));
    }

    // Update Objects & Collision
    setObjects(prev => {
      const updated: SkyObject[] = [];
      let collisionDetected = false;

      for (const obj of prev) {
        const nextDist = obj.distance - speed * 10 * deltaTime * 100;
        
        // Horizontal check for collision
        const isAligned = Math.abs(obj.lane - parachute.lane) < 0.4;
        
        if (nextDist <= 0) {
          if (isAligned) {
            if (obj.type === 'ring') onCapture(obj.color);
            else onPowerup(obj.type);
          } else if (obj.type === 'ring') {
            onMiss();
          }
          continue; // Remove object
        }

        updated.push({ ...obj, distance: nextDist });
      }

      return updated;
    });

    requestRef.current = requestAnimationFrame(update);
  }, [gameState, speed, parachute.lane, spawnObject, onCapture, onPowerup, onMiss]);

  useEffect(() => {
    requestRef.current = requestAnimationFrame(update);
    return () => {
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
    };
  }, [update]);

  const reset = () => {
    setObjects([]);
    setSpeed(INITIAL_SPEED);
    setParachute({ lane: 0, targetLane: 0, velocity: 0, altitude: 0 });
    nextSpawnRef.current = 0;
  };

  return { objects, speed, parachute, moveLeft, moveRight, reset };
}
