import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MousePointer2, MoveHorizontal, RotateCw, Zap, Info, Shield, CheckCircle2 } from 'lucide-react';

interface TutorialStep {
  title: string;
  description: string;
  icon: React.ReactNode;
  action?: string;
}

const STEPS: TutorialStep[] = [
  {
    title: "Movement",
    description: "Use Arrow keys or Swipe to change lanes. You need to align with approaching rings to capture them.",
    icon: <MoveHorizontal className="w-12 h-12 text-cyan-400" />,
    action: "Move Left/Right"
  },
  {
    title: "Capturing Colors",
    description: "Contact rings to add their color to your Core Cube at the bottom. Fill the grid with matching colors to advance.",
    icon: <MousePointer2 className="w-12 h-12 text-orange-400" />,
    action: "Hit Rings"
  },
  {
    title: "Rotating the Cube",
    description: "Use Q and E keys (or side buttons) to rotate your Cube grid. This lets you choose which slot to fill next!",
    icon: <RotateCw className="w-12 h-12 text-purple-400" />,
    action: "Press Q/E to rotate"
  },
  {
    title: "Power-Ups",
    description: "Magnet pulls colors to your lane. Slow-Mo stabilizes gravity to give you more reaction time.",
    icon: <Zap className="w-12 h-12 text-yellow-400" />,
    action: "Catch Zap icons"
  },
  {
     title: "Target: Stabilization",
     description: "Fill a 3x3 face successfully to stabilize your altitude. Good luck, Pilot!",
     icon: <Shield className="w-12 h-12 text-green-400" />,
     action: "Complete the grid"
  }
];

interface TutorialOverlayProps {
  onComplete: () => void;
}

export function TutorialOverlay({ onComplete }: TutorialOverlayProps) {
  const [currentStep, setCurrentStep] = useState(0);

  const next = () => {
    if (currentStep < STEPS.length - 1) {
      setCurrentStep(prev => prev + 1);
    } else {
      onComplete();
    }
  };

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center p-6 bg-black/90 backdrop-blur-xl">
      <AnimatePresence mode="wait">
        <motion.div
          key={currentStep}
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 1.1, y: -20 }}
          className="w-full max-w-sm bg-zinc-900 border border-white/10 rounded-[3rem] p-10 text-center shadow-3xl"
        >
          <div className="mb-8 flex justify-center">
            <motion.div
              animate={{ rotate: [0, -10, 10, -10, 0] }}
              transition={{ repeat: Infinity, duration: 3 }}
              className="p-6 bg-white/5 rounded-full"
            >
              {STEPS[currentStep].icon}
            </motion.div>
          </div>

          <div className="flex justify-center gap-1 mb-6">
            {STEPS.map((_, i) => (
              <div key={i} className={`h-1 rounded-full transition-all duration-300 ${i === currentStep ? 'w-8 bg-orange-500' : 'w-2 bg-zinc-800'}`} />
            ))}
          </div>

          <h2 className="text-3xl font-black mb-4 uppercase italic tracking-tighter">
            {STEPS[currentStep].title}
          </h2>
          
          <p className="text-zinc-400 text-sm leading-relaxed mb-10 font-medium">
            {STEPS[currentStep].description}
          </p>

          <div className="bg-white/5 border border-white/5 rounded-2xl p-4 mb-8">
             <div className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest mb-1">Instruction</div>
             <div className="text-white font-black text-sm italic">{STEPS[currentStep].action}</div>
          </div>

          <button
            onClick={next}
            className="w-full py-5 bg-white text-black rounded-2xl font-black text-lg uppercase flex items-center justify-center gap-2 hover:bg-zinc-200 active:scale-95 transition-all shadow-xl shadow-white/10"
          >
            {currentStep === STEPS.length - 1 ? "Start Ascent" : "Next Briefing"}
          </button>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
