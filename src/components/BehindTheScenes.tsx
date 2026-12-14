import React, { useEffect, useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, Maximize2, ArrowUpRight } from 'lucide-react';
import { BEHIND_THE_SCENES_ITEMS, BehindTheScenesItem } from '../data/gallery';
import { useSound } from '../context/SoundContext';

const ARTIFACT_FILTERS = [
  'All',
  'Early Sketch',
  'Wireframe',
  'Game Map',
  'Character Concept',
  'Environment Experiment',
  'Level Layout',
  'Prototype Screenshot',
] as const;

export const BehindTheScenes: React.FC = () => {
  const [filter, setFilter] = useState<string>('All');
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const { playTick } = useSound();

  const items =
    filter === 'All'
      ? BEHIND_THE_SCENES_ITEMS
      : BEHIND_THE_SCENES_ITEMS.filter((item) => item.artifactType === filter);

  const activeItem: BehindTheScenesItem | null =
    activeIndex !== null && items[activeIndex] ? items[activeIndex] : null;

  const handleNext = useCallback(() => {
    if (activeIndex === null) return;
    playTick();
    setActiveIndex((activeIndex + 1) % items.length);
  }, [activeIndex, items.length, playTick]);

  const handlePrev = useCallback(() => {
    if (activeIndex === null) return;
    playTick();
    setActiveIndex((activeIndex - 1 + items.length) % items.length);
  }, [activeIndex, items.length, playTick]);

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveIndex(null);
      if (e.key === 'ArrowRight') handleNext();
      if (e.key === 'ArrowLeft') handlePrev();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeIndex, handleNext, handlePrev]);

  return (
    <section
      id="behind-the-scenes"
      className="relative border-t border-white/10 bg-[#08090D] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="mb-10 flex flex-col justify-between gap-6 border-b border-white/10 pb-8 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs tracking-[0.22em] text-[#6B7CFF]">
              06 // PRE-PRODUCTION ARCHIVE
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#F4F4F4] sm:text-5xl">
              THE WORK BEHIND THE MAGIC
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#8B909C] sm:text-base">
              Sketches, greybox level maps, character sheets, wireframes, and volumetric lighting
              tests before final polish. Click any artifact to inspect fullscreen.
            </p>
          </div>
          <span className="font-mono text-xs tracking-[0.16em] text-[#8B909C]">
            {items.length} ARTIFACTS
          </span>
        </div>

        {/* Filter Bar */}
        <div className="mb-10 flex flex-wrap gap-2">
          {ARTIFACT_FILTERS.map((type) => {
            const active = filter === type;
            return (
              <button
                key={type}
                type="button"
                onClick={() => {
                  playTick();
                  setFilter(type);
                  setActiveIndex(null);
                }}
                className={`border px-3 py-1.5 font-mono text-[11px] tracking-[0.14em] transition-colors ${
                  active
                    ? 'border-[#6B7CFF] bg-[#6B7CFF] font-semibold text-[#08090D]'
                    : 'border-white/12 bg-[#10131B] text-[#8B909C] hover:border-white/30 hover:text-[#F4F4F4]'
                }`}
              >
                {type.toUpperCase()}
              </button>
            );
          })}
        </div>

        {/* Responsive Masonry Columns */}
        <div className="columns-1 gap-5 space-y-5 sm:columns-2 lg:columns-3">
          {items.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                playTick();
                setActiveIndex(idx);
              }}
              data-cursor="ZOOM"
              className="group relative block w-full break-inside-avoid overflow-hidden border border-white/12 bg-[#10131B] text-left transition-colors hover:border-[#A6FF4D]/60 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A6FF4D]"
            >
              <div className={`relative w-full overflow-hidden bg-[#08090D] ${item.aspectClass}`}>
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#08090D] via-transparent to-transparent opacity-80" />
                <span className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center border border-white/20 bg-[#08090D]/80 text-[#F4F4F4] opacity-0 transition-opacity group-hover:opacity-100">
                  <Maximize2 className="h-3.5 w-3.5" />
                </span>
              </div>
              <div className="p-4">
                <div className="flex items-center justify-between gap-2 font-mono text-[10px] tracking-[0.16em]">
                  <span className="text-[#A6FF4D]">{item.artifactType.toUpperCase()}</span>
                  <span className="text-[#8B909C]">{item.projectTitle}</span>
                </div>
                <h3 className="mt-1.5 font-display text-lg font-semibold text-[#F4F4F4]">
                  {item.title}
                </h3>
                <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#8B909C]">
                  {item.description}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Fullscreen Lightbox Modal */}
      <AnimatePresence>
        {activeItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            className="fixed inset-0 z-[80] flex flex-col justify-between bg-[#08090D]/96 p-4 backdrop-blur-lg sm:p-8"
            role="dialog"
            aria-modal="true"
            aria-label={activeItem.title}
          >
            {/* Top Bar */}
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div className="flex items-center gap-4 font-mono text-xs">
                <span className="text-[#A6FF4D]">{activeItem.artifactType.toUpperCase()}</span>
                <span className="text-white/20">|</span>
                <span className="text-[#8B909C]">
                  {String((activeIndex ?? 0) + 1).padStart(2, '0')} /{' '}
                  {String(items.length).padStart(2, '0')}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setActiveIndex(null)}
                aria-label="Close lightbox"
                className="flex h-10 w-10 items-center justify-center border border-white/20 text-[#F4F4F4] transition-colors hover:border-[#A6FF4D] hover:text-[#A6FF4D]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Center Stage */}
            <div className="relative my-4 flex flex-1 items-center justify-center overflow-hidden">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous artifact"
                className="absolute left-2 z-10 flex h-11 w-11 items-center justify-center border border-white/20 bg-[#10131B]/90 text-[#F4F4F4] transition-colors hover:border-[#A6FF4D] hover:text-[#A6FF4D] sm:left-4"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>

              <img
                src={activeItem.imageUrl}
                alt={activeItem.title}
                className="max-h-[65vh] w-auto max-w-full border border-white/12 object-contain"
              />

              <button
                type="button"
                onClick={handleNext}
                aria-label="Next artifact"
                className="absolute right-2 z-10 flex h-11 w-11 items-center justify-center border border-white/20 bg-[#10131B]/90 text-[#F4F4F4] transition-colors hover:border-[#A6FF4D] hover:text-[#A6FF4D] sm:right-4"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>

            {/* Bottom Caption & Project Association */}
            <div className="mx-auto flex w-full max-w-5xl flex-col justify-between gap-4 border-t border-white/10 pt-4 sm:flex-row sm:items-center">
              <div>
                <h3 className="font-display text-xl font-bold text-[#F4F4F4]">
                  {activeItem.title}
                </h3>
                <p className="mt-1 max-w-2xl text-sm text-[#8B909C]">{activeItem.description}</p>
              </div>
              <Link
                to={`/project/${activeItem.projectSlug}`}
                onClick={() => setActiveIndex(null)}
                className="inline-flex shrink-0 items-center gap-2 border border-[#A6FF4D]/50 bg-[#A6FF4D]/10 px-4 py-2.5 font-mono text-xs tracking-[0.15em] text-[#A6FF4D] transition-colors hover:bg-[#A6FF4D] hover:text-[#08090D]"
              >
                <span>PROJECT: {activeItem.projectTitle.toUpperCase()}</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
