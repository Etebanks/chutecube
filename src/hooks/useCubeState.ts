import { useState, useCallback } from 'react';
import { Color, CubeCell } from '../types';
import { COLORS } from '../constants';

export function useCubeState() {
  const initGrid = (): CubeCell[][] => {
    return Array(3).fill(null).map(() => 
      Array(3).fill(null).map(() => ({
        color: 'none',
        targetColor: COLORS[Math.floor(Math.random() * COLORS.length)],
        filled: false
      }))
    );
  };

  const [grid, setGrid] = useState<CubeCell[][]>(initGrid());

  const addColor = useCallback((color: Color) => {
    setGrid(prev => {
      const newGrid = prev.map(row => row.map(cell => ({ ...cell })));
      
      // Find first empty cell that matches this color or just fill sequentially?
      // "Incorrect color placement may scramble cube slot"
      // Let's implement: find the first unfilled slot. If color matches target, fill it.
      // If not, maybe just fill it wrong and mark as error?
      
      let placed = false;
      for (let y = 0; y < 3; y++) {
        for (let x = 0; x < 3; x++) {
          if (!newGrid[y][x].filled) {
            newGrid[y][x].color = color;
            newGrid[y][x].filled = true;
            placed = true;
            break;
          }
        }
        if (placed) break;
      }
      
      return newGrid;
    });
  }, []);

  const checkCompletion = useCallback(() => {
    // Check rows and faces (MVP is 2D face only)
    let rowsCompleted = 0;
    let fullFace = true;
    
    for (let y = 0; y < 3; y++) {
      let rowFull = true;
      for (let x = 0; x < 3; x++) {
        if (!grid[y][x].filled || grid[y][x].color !== grid[y][x].targetColor) {
          rowFull = false;
          fullFace = false;
        }
      }
      if (rowFull) rowsCompleted++;
    }

    return { rowsCompleted, fullFace: fullFace && grid.every(r => r.every(c => c.filled)) };
  }, [grid]);

  const resetCube = () => setGrid(initGrid());

  const rotateFace = useCallback((direction: 'cw' | 'ccw') => {
    setGrid(prev => {
      const newGrid = Array(3).fill(null).map(() => Array(3).fill(null));
      for (let y = 0; y < 3; y++) {
        for (let x = 0; x < 3; x++) {
          if (direction === 'cw') {
            newGrid[x][2 - y] = { ...prev[y][x] };
          } else {
            newGrid[2 - x][y] = { ...prev[y][x] };
          }
        }
      }
      return newGrid;
    });
  }, []);

  return { grid, addColor, checkCompletion, resetCube, rotateFace };
}
