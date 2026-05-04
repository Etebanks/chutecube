import { useState, useRef, useCallback } from 'react';
import { VisualSound } from '../types';

export function useVisualSounds(enabled: boolean) {
  const [visualSounds, setVisualSounds] = useState<VisualSound[]>([]);
  const soundIdRef = useRef(0);

  const triggerVisualSound = useCallback((text: string, x: number, y: number) => {
    if (!enabled) return;
    const newSound: VisualSound = { id: soundIdRef.current++, text, x, y };
    setVisualSounds(prev => [...prev.slice(-4), newSound]);
    setTimeout(() => {
      setVisualSounds(prev => prev.filter(s => s.id !== newSound.id));
    }, 600);
  }, [enabled]);

  return { visualSounds, triggerVisualSound };
}
