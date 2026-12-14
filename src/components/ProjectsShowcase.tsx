import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PROJECTS_DATA, PROJECT_CATEGORIES, ProjectCategory } from '../data/projects';
import { ProjectCard } from './ProjectCard';
import { useSound } from '../context/SoundContext';

export const ProjectsShowcase: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<'All' | ProjectCategory>('All');
  const { playTick } = useSound();

  const filteredProjects =
    selectedCategory === 'All'
      ? PROJECTS_DATA
      : PROJECTS_DATA.filter((p) => p.category === selectedCategory);

  return (
    <section
      id="projects"
      className="relative border-t border-white/10 bg-[#08090D] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="mb-10 flex flex-col justify-between gap-6 border-b border-white/10 pb-8 lg:flex-row lg:items-end">
          <div>
            <p className="font-mono text-xs tracking-[0.22em] text-[#A6FF4D]">
              02 // GAME PROJECT ARCHIVE
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#F4F4F4] sm:text-5xl">
              WORLDS I&apos;VE CREATED
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#8B909C] sm:text-base">
              Select any world to enter its full interactive design dossier—covering story, core
              loop, mechanics, level topology, UI/UX, and lessons learned.
            </p>
          </div>
          <span className="font-mono text-xs tracking-[0.16em] text-[#8B909C]">
            DEMO CASE STUDIES // {String(filteredProjects.length).padStart(2, '0')} ACTIVE
          </span>
        </div>

        {/* Category Filters */}
        <div
          className="mb-12 flex flex-wrap gap-2"
          role="group"
          aria-label="Filter projects by genre"
        >
          {PROJECT_CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            const count =
              category === 'All'
                ? PROJECTS_DATA.length
                : PROJECTS_DATA.filter((p) => p.category === category).length;

            return (
              <button
                key={category}
                type="button"
                onClick={() => {
                  playTick();
                  setSelectedCategory(category);
                }}
                aria-pressed={active}
                className={`border px-4 py-2 font-mono text-xs tracking-[0.14em] transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A6FF4D] ${
                  active
                    ? 'border-[#A6FF4D] bg-[#A6FF4D] font-semibold text-[#08090D]'
                    : 'border-white/12 bg-[#10131B] text-[#8B909C] hover:border-white/30 hover:text-[#F4F4F4]'
                }`}
              >
                {category.toUpperCase()} <span className="opacity-70">({count})</span>
              </button>
            );
          })}
        </div>

        {/* Projects Grid */}
        <motion.div layout className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => (
              <ProjectCard key={project.slug} project={project} index={index} />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};
