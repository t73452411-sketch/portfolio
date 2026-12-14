import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PROFILE_DATA } from '../data/profile';
import { useReducedMotionPref } from '../hooks/useReducedMotionPref';

interface LoaderProps {
  onComplete: () => void;
}

const BOOT_LOGS = [
  'MOUNTING WORLD GEOMETRY...',
  'CALIBRATING VOLUMETRIC SHADERS...',
  'LOADING INTERACTIVE SYSTEMS...',
  'SYNCHRONIZING HUD TELEMETRY...',
];

export const Loader: React.FC<LoaderProps> = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [logIndex, setLogIndex] = useState(0);
  const [visible, setVisible] = useState(true);
  const reducedMotion = useReducedMotionPref();

  useEffect(() => {
    if (reducedMotion) {
      setProgress(100);
      const timer = setTimeout(() => {
        setVisible(false);
        onComplete();
      }, 250);
      return () => clearTimeout(timer);
    }

    const start = performance.now();
    const duration = 1350;
    let rafId = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const pct = Math.min(100, Math.round((elapsed / duration) * 100));
      setProgress(pct);
      setLogIndex(Math.min(BOOT_LOGS.length - 1, Math.floor((pct / 100) * BOOT_LOGS.length)));

      if (pct < 100) {
        rafId = requestAnimationFrame(tick);
      } else {
        setTimeout(() => {
          setVisible(false);
          onComplete();
        }, 220);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [onComplete, reducedMotion]);

  const handleSkip = () => {
    setVisible(false);
    onComplete();
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } }}
          className="fixed inset-0 z-[100] flex flex-col justify-between bg-[#08090D] p-6 sm:p-10"
          role="status"
          aria-live="polite"
          aria-label="Initializing portfolio experience"
        >
          <div className="flex items-center justify-between font-mono text-xs tracking-[0.2em] text-[#8B909C]">
            <span>{PROFILE_DATA.monogram} // WORLD ENGINE</span>
            <button
              type="button"
              onClick={handleSkip}
              className="border border-white/15 px-3 py-1 text-[11px] text-[#F4F4F4] transition-colors hover:border-[#A6FF4D] hover:text-[#A6FF4D]"
            >
              SKIP INTRO
            </button>
          </div>

          <div className="mx-auto w-full max-w-xl space-y-6">
            <div className="flex items-end justify-between">
              <div>
                <p className="font-mono text-xs tracking-[0.25em] text-[#A6FF4D]">
                  SYSTEM BOOT SEQUENCE
                </p>
                <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#F4F4F4] sm:text-4xl">
                  {PROFILE_DATA.brandName}
                </h2>
              </div>
              <span className="font-mono text-3xl font-semibold text-[#F4F4F4] sm:text-4xl">
                {String(progress).padStart(3, '0')}%
              </span>
            </div>

            <div className="relative h-1.5 w-full overflow-hidden bg-white/10">
              <div
                className="h-full bg-gradient-to-r from-[#6B7CFF] to-[#A6FF4D] transition-all duration-75"
                style={{ width: `${progress}%` }}
              />
            </div>

            <div className="flex items-center justify-between font-mono text-xs text-[#8B909C]">
              <span className="flex items-center gap-2">
                <span className="inline-block h-1.5 w-1.5 animate-pulse bg-[#A6FF4D]" />
                {BOOT_LOGS[logIndex]}
              </span>
              <span>BUILD 2026.12</span>
            </div>
          </div>

          <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.2em] text-[#8B909C]">
            <span>INTERACTIVE GAME DESIGN PORTFOLIO</span>
            <span>BEST EXPERIENCED WITH AUDIO ON</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
