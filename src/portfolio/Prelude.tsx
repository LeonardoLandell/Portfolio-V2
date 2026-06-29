import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";

interface PreludeProps {
  onComplete: () => void;
  key?: string;
}

export default function Prelude({ onComplete }: PreludeProps) {
  const [stage, setStage] = useState(0);

  useEffect(() => {
    // Stage 1: Reveal logo
    const timer1 = setTimeout(() => setStage(1), 800);
    // Stage 2: Reveal subtitle
    const timer2 = setTimeout(() => setStage(2), 2000);
    // Stage 3: Fade out and complete
    const timer3 = setTimeout(() => setStage(3), 3400);
    const timer4 = setTimeout(() => onComplete(), 4100);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
      clearTimeout(timer4);
    };
  }, [onComplete]);

  return (
    <AnimatePresence>
      {stage < 3 && (
        <motion.div
          id="prelude-container"
          className="fixed inset-0 bg-[#030712] z-50 flex flex-col items-center justify-center text-white"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
        >
          {/* Scanning lines effect */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,240,255,0.03)_0%,transparent_70%)] pointer-events-none" />
          <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.03),rgba(0,255,0,0.01),rgba(0,0,255,0.03))] bg-[length:100%_4px,3px_100%] pointer-events-none" />

          <div className="text-center relative">
            {/* Elegant Monogram Monolith */}
            <motion.div
              className="relative select-none"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="text-8xl md:text-9xl font-display font-extrabold tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-violet-500 to-magenta-500 select-none">
                LL
              </div>

              {/* Monogram wireframe stroke effect behind */}
              <div className="absolute inset-0 text-8xl md:text-9xl font-display font-extrabold tracking-widest text-transparent stroke-1 stroke-white/10 select-none pointer-events-none filter blur-[1px] translate-y-1 scale-105 opacity-40">
                LL
              </div>
            </motion.div>

            {/* Futuristic Subtitle Reveal */}
            <div className="h-8 mt-6 overflow-hidden">
              <AnimatePresence>
                {stage >= 1 && (
                  <motion.div
                    className="flex flex-col items-center"
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -20, opacity: 0 }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                  >
                    <span className="text-xs uppercase font-mono tracking-[0.4em] text-cyan-400">
                      Leonardo Landell
                    </span>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Load progress line */}
            <div className="w-48 h-[1px] bg-white/5 mx-auto mt-8 relative overflow-hidden">
              <motion.div
                className="absolute top-0 left-0 h-full bg-gradient-to-r from-cyan-400 to-magenta-500"
                initial={{ width: "0%" }}
                animate={{ width: "100%" }}
                transition={{ duration: 3.2, ease: [0.25, 0.46, 0.45, 0.94] }}
              />
            </div>

            <div className="h-6 mt-2">
              <AnimatePresence>
                {stage >= 2 && (
                  <motion.p
                    className="text-[10px] font-mono text-slate-500 uppercase tracking-widest"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.4 }}
                  >
                    Iniciando Core Engine...
                  </motion.p>
                )}
              </AnimatePresence>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
