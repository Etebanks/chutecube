import React from 'react';
import { motion } from 'motion/react';

interface ProgressBarProps {
  current: number;
  target: number;
  color?: string;
}

/**
 * Reusable Progress Bar for various HUD and menu elements
 */
export const ProgressBar: React.FC<ProgressBarProps> = ({ 
  current, 
  target, 
  color = "bg-sky-500" 
}) => {
  const percentage = Math.min(100, (current / target) * 100);

  return (
    <div className="w-full h-3 bg-gray-200 rounded-full overflow-hidden">
      <motion.div
        initial={{ width: 0 }}
        animate={{ width: `${percentage}%` }}
        transition={{ duration: 1, ease: "easeOut" }}
        className={`h-full ${color}`}
      />
    </div>
  );
};
