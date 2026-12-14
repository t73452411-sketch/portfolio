import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, HelpCircle } from 'lucide-react';
import { DESIGN_PROCESS_STEPS } from '../data/process';
import { useSound } from '../context/SoundContext';

export const Process: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const { playTick } = useSound();

  const current = DESIGN_PROCESS_STEPS[activeIndex];

  return (
    <section
      id="process"
      className="relative border-t border-white/10 bg-[#08090D] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="mb-14 border-b border-white/10 pb-8">
          <p className="font-mono text-xs tracking-[0.22em] text-[#6B7CFF]">
            04 // PRODUCTION PIPELINE
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#F4F4F4] sm:text-5xl">
            FROM AN IDEA TO A WORLD.
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#8B909C] sm:text-base">
            An interactive 7-stage methodology balancing player psychology, rapid playable
            validation, and atmospheric world-building.
          </p>
        </div>

        {/* Interactive Pipeline Nodes Rail */}
        <div className="mb-10 grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-7">
          {DESIGN_PROCESS_STEPS.map((item, idx) => {
            const isActive = idx === activeIndex;
            const isCompleted = idx < activeIndex;
            return (
              <button
                key={item.step}
                type="button"
                onClick={() => {
                  playTick();
                  setActiveIndex(idx);
                }}
                aria-pressed={isActive}
                className={`group relative flex flex-col justify-between border p-4 text-left transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A6FF4D] ${
                  isActive
                    ? 'border-[#A6FF4D] bg-[#10131B]'
                    : isCompleted
                      ? 'border-[#6B7CFF]/45 bg-[#10131B]/60'
                      : 'border-white/10 bg-[#10131B]/40 hover:border-white/30'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span
                    className={`font-mono text-xs font-semibold ${
                      isActive ? 'text-[#A6FF4D]' : isCompleted ? 'text-[#6B7CFF]' : 'text-[#8B909C]'
                    }`}
                  >
                    {item.step}
                  </span>
                  <span
                    className={`h-2 w-2 rounded-full transition-all ${
                      isActive
                        ? 'scale-125 bg-[#A6FF4D]'
                        : isCompleted
                          ? 'bg-[#6B7CFF]'
                          : 'bg-white/15'
                    }`}
                  />
                </div>
                <p
                  className={`mt-3 font-display text-xs font-bold tracking-wide ${
                    isActive ? 'text-[#F4F4F4]' : 'text-[#8B909C] group-hover:text-[#F4F4F4]'
                  }`}
                >
                  {item.title}
                </p>
                {isActive && (
                  <motion.div
                    layoutId="process-active-indicator"
                    className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#A6FF4D]"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Stage Interactive Diagram & Detail Card */}
        <div className="hud-frame bg-[#10131B] p-6 sm:p-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.step}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.18 }}
              className="grid grid-cols-1 gap-10 lg:grid-cols-12"
            >
              {/* Left Description */}
              <div className="space-y-6 lg:col-span-7">
                <div>
                  <span className="font-mono text-xs tracking-[0.2em] text-[#A6FF4D]">
                    STAGE {current.step} // {current.title}
                  </span>
                  <h3 className="mt-2 font-display text-2xl font-bold text-[#F4F4F4] sm:text-3xl">
                    {current.subtitle}
                  </h3>
                </div>

                <p className="text-base leading-relaxed text-[#8B909C]">{current.description}</p>

                <div className="border-l-2 border-[#6B7CFF] bg-[#08090D] p-4">
                  <div className="flex items-center gap-2 font-mono text-[11px] tracking-[0.16em] text-[#6B7CFF]">
                    <HelpCircle className="h-3.5 w-3.5" />
                    <span>CRITICAL DESIGN QUESTION</span>
                  </div>
                  <p className="mt-2 text-sm italic text-[#F4F4F4]">{current.keyQuestion}</p>
                </div>

                <div className="grid grid-cols-3 gap-3 pt-2">
                  {current.nodeMetrics.map((m) => (
                    <div key={m.label} className="border border-white/10 bg-[#08090D] p-3">
                      <p className="font-mono text-[10px] tracking-[0.14em] text-[#8B909C]">
                        {m.label}
                      </p>
                      <p className="mt-1 font-display text-sm font-semibold text-[#F4F4F4]">
                        {m.value}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right Animated Flow Diagram: Inputs -> Stage Core -> Outputs */}
              <div className="flex flex-col justify-center lg:col-span-5">
                <div className="border border-white/12 bg-[#08090D] p-6">
                  <p className="mb-4 font-mono text-[10px] tracking-[0.2em] text-[#8B909C]">
                    SYSTEM DATA FLOW DIAGRAM
                  </p>

                  <div className="space-y-5">
                    {/* Inputs */}
                    <div>
                      <p className="mb-2 font-mono text-[10px] tracking-[0.16em] text-[#6B7CFF]">
                        INPUTS
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {current.inputs.map((inp) => (
                          <span
                            key={inp}
                            className="border border-[#6B7CFF]/35 bg-[#6B7CFF]/10 px-2.5 py-1 font-mono text-[11px] text-[#F4F4F4]"
                          >
                            {inp}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Animated Connector */}
                    <div className="flex items-center gap-3 py-1">
                      <div className="h-px flex-1 bg-gradient-to-r from-[#6B7CFF] to-[#A6FF4D]" />
                      <div className="flex items-center gap-2 border border-[#A6FF4D]/50 bg-[#A6FF4D]/10 px-3 py-1.5 font-mono text-xs font-semibold text-[#A6FF4D]">
                        <span>{current.step}</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                        <span>SYNTHESIS</span>
                      </div>
                      <div className="h-px flex-1 bg-gradient-to-r from-[#A6FF4D] to-white/20" />
                    </div>

                    {/* Outputs */}
                    <div>
                      <p className="mb-2 font-mono text-[10px] tracking-[0.16em] text-[#A6FF4D]">
                        DELIVERABLES
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {current.outputs.map((out) => (
                          <span
                            key={out}
                            className="border border-[#A6FF4D]/40 bg-[#A6FF4D]/10 px-2.5 py-1 font-mono text-[11px] text-[#A6FF4D]"
                          >
                            {out}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};
