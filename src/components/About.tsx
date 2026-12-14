import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Layers, Sparkles, Compass, ChevronRight, Info } from 'lucide-react';
import { PROFILE_DATA, DESIGNER_STATS, EXPERIENCE_TIMELINE } from '../data/profile';
import { useReducedMotionPref } from '../hooks/useReducedMotionPref';
import { useSound } from '../context/SoundContext';

const AnimatedCounter: React.FC<{ target: number; suffix?: string }> = ({ target, suffix = '' }) => {
  const [count, setCount] = useState(0);
  const [hasRun, setHasRun] = useState(false);
  const ref = useRef<HTMLSpanElement>(null);
  const reducedMotion = useReducedMotionPref();

  useEffect(() => {
    if (reducedMotion) {
      setCount(target);
      return;
    }

    const el = ref.current;
    if (!el || hasRun) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setHasRun(true);
          const start = performance.now();
          const duration = 1100;

          const step = (now: number) => {
            const progress = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setCount(Math.round(eased * target));
            if (progress < 1) requestAnimationFrame(step);
          };

          requestAnimationFrame(step);
          observer.disconnect();
        }
      },
      { threshold: 0.4 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [target, hasRun, reducedMotion]);

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  );
};

export const About: React.FC = () => {
  const [activeTimelineId, setActiveTimelineId] = useState(EXPERIENCE_TIMELINE[0].id);
  const { playTick } = useSound();

  const activeMilestone =
    EXPERIENCE_TIMELINE.find((item) => item.id === activeTimelineId) || EXPERIENCE_TIMELINE[0];

  return (
    <section
      id="about"
      className="relative border-t border-white/10 bg-[#08090D] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-14 flex flex-col justify-between gap-6 border-b border-white/10 pb-8 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs tracking-[0.22em] text-[#A6FF4D]">
              01 // ARCHITECT PROFILE
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#F4F4F4] sm:text-5xl">
              {PROFILE_DATA.headline}
            </h2>
          </div>
          <div className="flex items-center gap-2 border border-white/12 bg-[#10131B] px-3.5 py-2 font-mono text-[11px] text-[#8B909C]">
            <Info className="h-3.5 w-3.5 shrink-0 text-[#6B7CFF]" />
            <span>Editable template profile &amp; demo milestones</span>
          </div>
        </div>

        {/* Profile Grid: Portrait + Narrative Pillars */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Portrait Viewport */}
          <div className="lg:col-span-5">
            <div className="hud-frame group relative overflow-hidden bg-[#10131B]">
              <div className="aspect-[3/4] w-full overflow-hidden">
                <img
                  src={PROFILE_DATA.portraitUrl}
                  alt={`${PROFILE_DATA.designerName} — Game Designer studio portrait`}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#08090D] via-transparent to-transparent"
                aria-hidden="true"
              />
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <p className="font-mono text-[11px] tracking-[0.2em] text-[#A6FF4D]">
                  {PROFILE_DATA.monogram} // DESIGNER
                </p>
                <h3 className="mt-1 font-display text-2xl font-bold text-[#F4F4F4]">
                  {PROFILE_DATA.designerName}
                </h3>
                <p className="mt-1 text-sm text-[#8B909C]">{PROFILE_DATA.availability}</p>
              </div>
            </div>
          </div>

          {/* Bio, Philosophy, Process, Personal Statement */}
          <div className="flex flex-col justify-between space-y-8 lg:col-span-7">
            <div className="space-y-6">
              <p className="text-xl font-medium leading-relaxed text-[#F4F4F4] sm:text-2xl">
                {PROFILE_DATA.introduction}
              </p>
              <p className="text-base leading-relaxed text-[#8B909C]">{PROFILE_DATA.background}</p>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="border border-white/12 bg-[#10131B] p-5 transition-colors hover:border-[#A6FF4D]/50">
                <div className="mb-3 flex items-center gap-2 font-mono text-xs tracking-[0.16em] text-[#A6FF4D]">
                  <Compass className="h-4 w-4" />
                  <span>DESIGN PHILOSOPHY</span>
                </div>
                <p className="text-sm leading-relaxed text-[#8B909C]">
                  {PROFILE_DATA.philosophy}
                </p>
              </div>

              <div className="border border-white/12 bg-[#10131B] p-5 transition-colors hover:border-[#6B7CFF]/50">
                <div className="mb-3 flex items-center gap-2 font-mono text-xs tracking-[0.16em] text-[#6B7CFF]">
                  <Layers className="h-4 w-4" />
                  <span>CREATIVE PROCESS</span>
                </div>
                <p className="text-sm leading-relaxed text-[#8B909C]">
                  {PROFILE_DATA.creativeProcessSummary}
                </p>
              </div>
            </div>

            {/* Personal Statement */}
            <blockquote className="border-l-2 border-[#A6FF4D] bg-[#10131B]/70 px-6 py-5">
              <div className="mb-2 flex items-center gap-2 font-mono text-[11px] tracking-[0.2em] text-[#8B909C]">
                <Sparkles className="h-3.5 w-3.5 text-[#A6FF4D]" />
                <span>PERSONAL STATEMENT</span>
              </div>
              <p className="font-display text-lg italic leading-relaxed text-[#F4F4F4]">
                {PROFILE_DATA.personalStatement}
              </p>
            </blockquote>
          </div>
        </div>

        {/* Animated Statistics Row */}
        <div className="mt-16 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {DESIGNER_STATS.map((stat) => (
            <div
              key={stat.id}
              className="border border-white/12 bg-[#10131B] p-6 transition-colors hover:border-white/30"
            >
              <p className="font-display text-3xl font-bold text-[#F4F4F4] sm:text-4xl">
                <AnimatedCounter target={stat.value} suffix={stat.suffix} />
              </p>
              <p className="mt-2 font-mono text-xs tracking-[0.14em] text-[#A6FF4D]">
                {stat.label.toUpperCase()}
              </p>
              <p className="mt-1 font-mono text-[10px] text-[#8B909C]">{stat.note}</p>
            </div>
          ))}
        </div>

        {/* Interactive Journey Timeline */}
        <div className="mt-20 border border-white/12 bg-[#10131B]">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 px-6 py-4">
            <span className="font-mono text-xs tracking-[0.2em] text-[#F4F4F4]">
              INTERACTIVE JOURNEY TIMELINE
            </span>
            <span className="font-mono text-[11px] text-[#8B909C]">
              SELECT A PHASE TO INSPECT
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Timeline Selector Rail */}
            <div
              className="divide-y divide-white/10 border-b border-white/10 lg:col-span-5 lg:border-b-0 lg:border-r"
              role="tablist"
              aria-label="Designer Journey Timeline"
            >
              {EXPERIENCE_TIMELINE.map((item) => {
                const isSelected = item.id === activeTimelineId;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => {
                      playTick();
                      setActiveTimelineId(item.id);
                    }}
                    className={`flex w-full items-center justify-between px-6 py-5 text-left transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#A6FF4D] ${
                      isSelected
                        ? 'bg-[#08090D] text-[#F4F4F4]'
                        : 'text-[#8B909C] hover:bg-white/[0.02] hover:text-[#F4F4F4]'
                    }`}
                  >
                    <div>
                      <p
                        className={`font-mono text-[11px] tracking-[0.18em] ${
                          isSelected ? 'text-[#A6FF4D]' : 'text-[#8B909C]'
                        }`}
                      >
                        {item.period}
                      </p>
                      <p className="mt-1 font-display text-base font-semibold">{item.phase}</p>
                    </div>
                    <ChevronRight
                      className={`h-4 w-4 transition-transform ${
                        isSelected ? 'translate-x-1 text-[#A6FF4D]' : 'opacity-40'
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            {/* Active Phase Detail Panel */}
            <div className="p-6 sm:p-8 lg:col-span-7">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeMilestone.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25 }}
                  role="tabpanel"
                  className="space-y-5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-xs tracking-[0.18em] text-[#6B7CFF]">
                      {activeMilestone.context}
                    </span>
                    <span className="border border-white/10 px-2.5 py-0.5 font-mono text-[10px] text-[#8B909C]">
                      {activeMilestone.period}
                    </span>
                  </div>

                  <h3 className="font-display text-2xl font-bold text-[#F4F4F4]">
                    {activeMilestone.title}
                  </h3>

                  <p className="text-base leading-relaxed text-[#8B909C]">
                    {activeMilestone.summary}
                  </p>

                  <div className="border-t border-white/10 pt-5">
                    <p className="mb-3 font-mono text-[11px] tracking-[0.18em] text-[#A6FF4D]">
                      KEY FOCUS AREAS
                    </p>
                    <ul className="space-y-2.5">
                      {activeMilestone.highlights.map((hl) => (
                        <li key={hl} className="flex items-start gap-3 text-sm text-[#F4F4F4]/90">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-[#A6FF4D]" />
                          <span>{hl}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
