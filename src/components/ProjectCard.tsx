import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { GameProject } from '../data/projects';
import { useSound } from '../context/SoundContext';

interface ProjectCardProps {
  project: GameProject;
  index: number;
}

export const ProjectCard = React.forwardRef<HTMLElement, ProjectCardProps>(
  ({ project, index }, ref) => {
    const { playTick } = useSound();
    const isLime = project.accentColor === 'lime';

    return (
      <motion.article
        ref={ref}
        layout
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96 }}
        transition={{ duration: 0.35, delay: index * 0.04 }}
        className="group relative flex flex-col border border-white/12 bg-[#10131B] transition-colors hover:border-white/30"
        data-cursor="INSPECT"
      >
        <Link
          to={`/project/${project.slug}`}
          onClick={playTick}
          className="flex h-full flex-col focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A6FF4D]"
        >
          {/* Cover Artwork Viewport */}
          <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#08090D]">
            <img
              src={project.coverImage}
              alt={`${project.title} — ${project.genre} concept artwork`}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />
            <div
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#10131B] via-transparent to-[#08090D]/40"
              aria-hidden="true"
            />

            {/* Top Telemetry Strip */}
            <div className="absolute left-3 right-3 top-3 flex items-center justify-between gap-2">
              <span className="border border-white/15 bg-[#08090D]/80 px-2.5 py-1 font-mono text-[10px] tracking-[0.18em] text-[#F4F4F4] backdrop-blur-sm">
                {project.code}
              </span>
              <span
                className={`border px-2.5 py-1 font-mono text-[10px] tracking-[0.15em] backdrop-blur-sm ${
                  isLime
                    ? 'border-[#A6FF4D]/40 bg-[#A6FF4D]/10 text-[#A6FF4D]'
                    : 'border-[#6B7CFF]/40 bg-[#6B7CFF]/10 text-[#6B7CFF]'
                }`}
              >
                {project.category.toUpperCase()}
              </span>
            </div>

            {/* Bottom Year & Status */}
            <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between font-mono text-[10px] tracking-[0.16em] text-[#8B909C]">
              <span>{project.status}</span>
              <span className="text-[#F4F4F4]">{project.year}</span>
            </div>
          </div>

          {/* Metadata Body */}
          <div className="flex flex-1 flex-col justify-between p-6">
            <div>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="font-mono text-[11px] tracking-[0.15em] text-[#8B909C]">
                    {project.genre}
                  </p>
                  <h3 className="mt-1.5 font-display text-2xl font-bold tracking-tight text-[#F4F4F4] transition-colors group-hover:text-[#A6FF4D]">
                    {project.title}
                  </h3>
                </div>
                <span className="flex h-9 w-9 shrink-0 items-center justify-center border border-white/15 text-[#F4F4F4] transition-all group-hover:border-[#A6FF4D] group-hover:bg-[#A6FF4D] group-hover:text-[#08090D]">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </div>

              <p className="mt-3 text-sm leading-relaxed text-[#8B909C]">
                {project.shortDescription}
              </p>
            </div>

            <div className="mt-6 border-t border-white/10 pt-4">
              <p className="mb-2.5 font-mono text-[11px] text-[#F4F4F4]/80">
                ROLE: <span className="text-[#8B909C]">{project.role}</span>
              </p>
              <div className="flex flex-wrap gap-1.5">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="border border-white/10 bg-[#08090D] px-2 py-0.5 font-mono text-[10px] tracking-wider text-[#8B909C]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </Link>
      </motion.article>
    );
  }
);

ProjectCard.displayName = 'ProjectCard';
