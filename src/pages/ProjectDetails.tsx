import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  Maximize2,
  X,
  ChevronLeft,
  ChevronRight,
  Play,
  Layers,
  Cpu,
  CheckCircle2,
} from 'lucide-react';
import { PROJECTS_DATA } from '../data/projects';
import { useSound } from '../context/SoundContext';

export const ProjectDetails: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const { playTick } = useSound();
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const [motionPlaying, setMotionPlaying] = useState(false);

  const projectIndex = PROJECTS_DATA.findIndex((p) => p.slug === slug);
  const project = projectIndex >= 0 ? PROJECTS_DATA[projectIndex] : null;

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    setLightboxIdx(null);
    setMotionPlaying(false);
  }, [slug]);

  useEffect(() => {
    if (lightboxIdx === null || !project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIdx(null);
      if (e.key === 'ArrowRight') setLightboxIdx((lightboxIdx + 1) % project.gallery.length);
      if (e.key === 'ArrowLeft')
        setLightboxIdx((lightboxIdx - 1 + project.gallery.length) % project.gallery.length);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIdx, project]);

  if (!project) {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center bg-[#08090D] px-4 text-center">
        <p className="font-mono text-xs tracking-[0.2em] text-[#A6FF4D]">ERROR 404 // SECTOR LOST</p>
        <h1 className="mt-3 font-display text-4xl font-bold text-[#F4F4F4]">PROJECT NOT FOUND</h1>
        <Link
          to="/"
          className="mt-8 inline-flex items-center gap-2 border border-white/20 px-5 py-3 font-mono text-xs tracking-[0.16em] text-[#F4F4F4] hover:border-[#A6FF4D] hover:text-[#A6FF4D]"
        >
          <ArrowLeft className="h-4 w-4" />
          RETURN TO BASE
        </Link>
      </main>
    );
  }

  const prevProject =
    PROJECTS_DATA[(projectIndex - 1 + PROJECTS_DATA.length) % PROJECTS_DATA.length];
  const nextProject = PROJECTS_DATA[(projectIndex + 1) % PROJECTS_DATA.length];

  return (
    <main className="min-h-screen bg-[#08090D] pb-24 pt-20">
      {/* 1. CINEMATIC PROJECT INTRODUCTION & 2. COVER ARTWORK */}
      <section className="relative overflow-hidden border-b border-white/10">
        <div className="relative h-[56vh] min-h-[420px] w-full overflow-hidden">
          <img
            src={project.coverImage}
            alt={project.title}
            className="h-full w-full object-cover opacity-75"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#08090D] via-[#08090D]/55 to-[#08090D]/80" />

          <div className="absolute inset-0 mx-auto flex max-w-7xl flex-col justify-between px-4 py-8 sm:px-6 lg:px-8">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <button
                type="button"
                onClick={() => {
                  playTick();
                  navigate('/#projects');
                }}
                className="inline-flex items-center gap-2 border border-white/20 bg-[#08090D]/80 px-4 py-2 font-mono text-xs tracking-[0.16em] text-[#F4F4F4] backdrop-blur-md transition-colors hover:border-[#A6FF4D] hover:text-[#A6FF4D]"
              >
                <ArrowLeft className="h-4 w-4" />
                BACK TO PROJECTS
              </button>
              <span className="border border-[#A6FF4D]/40 bg-[#A6FF4D]/10 px-3 py-1 font-mono text-[11px] tracking-[0.18em] text-[#A6FF4D]">
                {project.status}
              </span>
            </div>

            <div className="max-w-4xl">
              <p className="font-mono text-xs tracking-[0.22em] text-[#6B7CFF]">
                {project.code} // {project.category.toUpperCase()} // {project.year}
              </p>
              <h1 className="mt-3 font-display text-4xl font-bold tracking-tight text-[#F4F4F4] sm:text-6xl">
                {project.title}
              </h1>
              <p className="mt-3 font-mono text-sm tracking-[0.14em] text-[#A6FF4D]">
                {project.cinematicIntro.tagline}
              </p>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#F4F4F4]/85">
                {project.cinematicIntro.logline}
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {project.cinematicIntro.pillars.map((pillar) => (
                  <span
                    key={pillar}
                    className="border border-white/15 bg-[#10131B]/90 px-3 py-1 font-mono text-[11px] tracking-wider text-[#F4F4F4]"
                  >
                    PILLAR // {pillar.toUpperCase()}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl space-y-20 px-4 pt-16 sm:px-6 lg:px-8">
        {/* 3. GAME OVERVIEW */}
        <section aria-labelledby="sec-overview">
          <div className="mb-6 flex items-center gap-3">
            <span className="font-mono text-xs text-[#A6FF4D]">03</span>
            <h2 id="sec-overview" className="font-display text-2xl font-bold text-[#F4F4F4]">
              GAME OVERVIEW
            </h2>
          </div>
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="border border-white/12 bg-[#10131B] p-6 lg:col-span-7">
              <p className="text-base leading-relaxed text-[#F4F4F4]/90">
                {project.overview.summary}
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4 lg:col-span-5">
              {[
                { k: 'ROLE', v: project.role },
                { k: 'PLATFORM', v: project.overview.platform },
                { k: 'PERSPECTIVE', v: project.overview.perspective },
                { k: 'SCOPE', v: project.overview.targetDuration },
              ].map((spec) => (
                <div key={spec.k} className="border border-white/12 bg-[#10131B] p-4">
                  <p className="font-mono text-[10px] tracking-[0.18em] text-[#8B909C]">{spec.k}</p>
                  <p className="mt-1.5 text-sm font-medium text-[#F4F4F4]">{spec.v}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 4. STORY AND CONCEPT */}
        <section aria-labelledby="sec-story" className="border-t border-white/10 pt-14">
          <div className="mb-6 flex items-center gap-3">
            <span className="font-mono text-xs text-[#A6FF4D]">04</span>
            <h2 id="sec-story" className="font-display text-2xl font-bold text-[#F4F4F4]">
              STORY &amp; CONCEPT
            </h2>
          </div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            <div className="border border-white/12 bg-[#10131B] p-6">
              <p className="font-mono text-xs tracking-[0.16em] text-[#A6FF4D]">PREMISE</p>
              <p className="mt-3 text-sm leading-relaxed text-[#8B909C]">
                {project.storyAndConcept.premise}
              </p>
            </div>
            <div className="border border-white/12 bg-[#10131B] p-6">
              <p className="font-mono text-xs tracking-[0.16em] text-[#6B7CFF]">WORLD LORE</p>
              <p className="mt-3 text-sm leading-relaxed text-[#8B909C]">
                {project.storyAndConcept.worldLore}
              </p>
            </div>
            <div className="border border-white/12 bg-[#10131B] p-6">
              <p className="font-mono text-xs tracking-[0.16em] text-[#F4F4F4]">NARRATIVE THEME</p>
              <p className="mt-3 text-sm leading-relaxed text-[#8B909C]">
                {project.storyAndConcept.narrativeTheme}
              </p>
            </div>
          </div>
        </section>

        {/* 5. GAMEPLAY MECHANICS & 6. CORE GAME LOOP */}
        <section aria-labelledby="sec-mechanics" className="border-t border-white/10 pt-14">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="mb-6 flex items-center gap-3">
                <span className="font-mono text-xs text-[#A6FF4D]">05</span>
                <h2 id="sec-mechanics" className="font-display text-2xl font-bold text-[#F4F4F4]">
                  GAMEPLAY MECHANICS
                </h2>
              </div>
              <div className="space-y-4">
                {project.gameplayMechanics.map((mech) => (
                  <div
                    key={mech.title}
                    className="border border-white/12 bg-[#10131B] p-5 transition-colors hover:border-[#A6FF4D]/50"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-display text-lg font-semibold text-[#F4F4F4]">
                        {mech.title}
                      </h3>
                      <span className="border border-[#A6FF4D]/35 bg-[#A6FF4D]/10 px-2.5 py-0.5 font-mono text-[10px] tracking-[0.15em] text-[#A6FF4D]">
                        {mech.playerVerb}
                      </span>
                    </div>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#8B909C]">
                      {mech.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="mb-6 flex items-center gap-3">
                <span className="font-mono text-xs text-[#6B7CFF]">06</span>
                <h2 className="font-display text-2xl font-bold text-[#F4F4F4]">CORE GAME LOOP</h2>
              </div>
              <div className="hud-frame bg-[#10131B] p-6">
                <p className="mb-6 text-sm leading-relaxed text-[#8B909C]">
                  {project.coreGameLoop.loopSummary}
                </p>
                <div className="space-y-3">
                  {project.coreGameLoop.phases.map((phase) => (
                    <div
                      key={phase.step}
                      className="flex items-start gap-4 border border-white/10 bg-[#08090D] p-4"
                    >
                      <span className="font-mono text-sm font-bold text-[#A6FF4D]">
                        {phase.step}
                      </span>
                      <div>
                        <p className="font-mono text-xs font-semibold tracking-[0.16em] text-[#F4F4F4]">
                          {phase.label}
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-[#8B909C]">
                          {phase.detail}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 7. CHARACTER, 8. ENVIRONMENT, 9. LEVEL, 10. UI/UX */}
        <section className="border-t border-white/10 pt-14">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {/* 7. Character Design */}
            <div className="border border-white/12 bg-[#10131B] p-6">
              <p className="font-mono text-xs tracking-[0.18em] text-[#A6FF4D]">
                07 // CHARACTER DESIGN
              </p>
              <div className="mt-4 space-y-3 text-sm leading-relaxed text-[#8B909C]">
                <p>
                  <strong className="text-[#F4F4F4]">Protagonist:</strong>{' '}
                  {project.characterDesign.protagonist}
                </p>
                <p>
                  <strong className="text-[#F4F4F4]">Silhouette:</strong>{' '}
                  {project.characterDesign.silhouetteNotes}
                </p>
                <p>
                  <strong className="text-[#F4F4F4]">System Tie-In:</strong>{' '}
                  {project.characterDesign.abilityTieIn}
                </p>
              </div>
            </div>

            {/* 8. Environment Design */}
            <div className="border border-white/12 bg-[#10131B] p-6">
              <p className="font-mono text-xs tracking-[0.18em] text-[#6B7CFF]">
                08 // ENVIRONMENT DESIGN
              </p>
              <div className="mt-4 space-y-3 text-sm leading-relaxed text-[#8B909C]">
                <p>
                  <strong className="text-[#F4F4F4]">Biome Direction:</strong>{' '}
                  {project.environmentDesign.biomeSummary}
                </p>
                <p>
                  <strong className="text-[#F4F4F4]">Lighting Pass:</strong>{' '}
                  {project.environmentDesign.lightingDirection}
                </p>
                <p>
                  <strong className="text-[#F4F4F4]">Landmarks:</strong>{' '}
                  {project.environmentDesign.landmarkStrategy}
                </p>
              </div>
            </div>

            {/* 9. Level Design */}
            <div className="border border-white/12 bg-[#10131B] p-6">
              <p className="font-mono text-xs tracking-[0.18em] text-[#A6FF4D]">
                09 // LEVEL DESIGN
              </p>
              <div className="mt-4 space-y-3 text-sm leading-relaxed text-[#8B909C]">
                <p>
                  <strong className="text-[#F4F4F4]">Spatial Topology:</strong>{' '}
                  {project.levelDesign.spatialStructure}
                </p>
                <p>
                  <strong className="text-[#F4F4F4]">Pacing Curve:</strong>{' '}
                  {project.levelDesign.pacingArc}
                </p>
                <p>
                  <strong className="text-[#F4F4F4]">Sightlines:</strong>{' '}
                  {project.levelDesign.sightlineNotes}
                </p>
              </div>
            </div>

            {/* 10. UI/UX Design */}
            <div className="border border-white/12 bg-[#10131B] p-6">
              <p className="font-mono text-xs tracking-[0.18em] text-[#6B7CFF]">
                10 // UI / UX DESIGN
              </p>
              <p className="mt-4 text-sm leading-relaxed text-[#F4F4F4]/90">
                {project.uiUxDesign.philosophy}
              </p>
              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <p className="font-mono text-[10px] tracking-[0.16em] text-[#A6FF4D]">
                    DIEGETIC HUD
                  </p>
                  <ul className="mt-2 space-y-1.5 text-xs text-[#8B909C]">
                    {project.uiUxDesign.diegeticElements.map((el) => (
                      <li key={el}>• {el}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="font-mono text-[10px] tracking-[0.16em] text-[#6B7CFF]">
                    ACCESSIBILITY
                  </p>
                  <ul className="mt-2 space-y-1.5 text-xs text-[#8B909C]">
                    {project.uiUxDesign.accessibilityFeatures.map((acc) => (
                      <li key={acc}>• {acc}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 11. DEVELOPMENT PROCESS & 12. CHALLENGES & SOLUTIONS */}
        <section className="border-t border-white/10 pt-14">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="mb-6 flex items-center gap-3">
                <Layers className="h-4 w-4 text-[#A6FF4D]" />
                <h2 className="font-display text-2xl font-bold text-[#F4F4F4]">
                  11 // DEVELOPMENT PROCESS
                </h2>
              </div>
              <div className="space-y-3">
                {project.developmentProcess.phases.map((p, i) => (
                  <div key={p.stage} className="border border-white/12 bg-[#10131B] p-4">
                    <p className="font-mono text-xs text-[#A6FF4D]">
                      0{i + 1} // {p.stage.toUpperCase()}
                    </p>
                    <p className="mt-1.5 text-sm text-[#8B909C]">{p.focus}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-7">
              <h2 className="mb-6 font-display text-2xl font-bold text-[#F4F4F4]">
                12 // CHALLENGES &amp; SOLUTIONS
              </h2>
              <div className="space-y-4">
                {project.challengesAndSolutions.map((cs) => (
                  <div key={cs.challenge} className="border border-white/12 bg-[#10131B] p-6">
                    <p className="font-mono text-[11px] tracking-[0.16em] text-[#FF6B6B]">
                      BOTTLENECK / CHALLENGE
                    </p>
                    <p className="mt-1.5 text-sm font-medium text-[#F4F4F4]">{cs.challenge}</p>
                    <div className="my-3 h-px bg-white/10" />
                    <p className="font-mono text-[11px] tracking-[0.16em] text-[#A6FF4D]">
                      DESIGN SOLUTION
                    </p>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#8B909C]">{cs.solution}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 13. SCREENSHOTS & VIDEO / MOTION GALLERY */}
        <section className="border-t border-white/10 pt-14">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
            <h2 className="font-display text-2xl font-bold text-[#F4F4F4]">
              13 // SCREENSHOTS &amp; INTERACTIVE REEL
            </h2>
            <span className="font-mono text-xs text-[#8B909C]">CLICK TO EXPAND FULLSCREEN</span>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {project.gallery.map((media, idx) => (
              <div
                key={media.id}
                className="group flex flex-col border border-white/12 bg-[#10131B]"
              >
                <div className="relative aspect-video overflow-hidden bg-[#08090D]">
                  <img
                    src={media.imageUrl}
                    alt={media.title}
                    loading="lazy"
                    className={`h-full w-full object-cover transition-transform duration-1000 ${
                      media.type === 'motion-reel' && motionPlaying ? 'scale-110' : 'group-hover:scale-105'
                    }`}
                  />
                  {media.type === 'motion-reel' && (
                    <button
                      type="button"
                      onClick={() => setMotionPlaying((prev) => !prev)}
                      className="absolute bottom-3 left-3 inline-flex items-center gap-2 border border-[#A6FF4D]/50 bg-[#08090D]/85 px-3 py-1.5 font-mono text-[10px] tracking-[0.14em] text-[#A6FF4D]"
                    >
                      <Play className="h-3 w-3" />
                      {motionPlaying ? 'PAUSE PAN REEL' : 'PREVIEW MOTION REEL'}
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => {
                      playTick();
                      setLightboxIdx(idx);
                    }}
                    aria-label={`Open ${media.title} fullscreen`}
                    className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center border border-white/20 bg-[#08090D]/80 text-[#F4F4F4] transition-colors hover:border-[#A6FF4D] hover:text-[#A6FF4D]"
                  >
                    <Maximize2 className="h-4 w-4" />
                  </button>
                </div>
                <div className="p-4">
                  <p className="font-display text-base font-semibold text-[#F4F4F4]">
                    {media.title}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[#8B909C]">{media.caption}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 14. TECHNOLOGIES USED & 15. LESSONS LEARNED */}
        <section className="border-t border-white/10 pt-14">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="border border-white/12 bg-[#10131B] p-6 lg:col-span-5">
              <div className="mb-4 flex items-center gap-2 font-mono text-xs tracking-[0.18em] text-[#6B7CFF]">
                <Cpu className="h-4 w-4" />
                <span>14 // TECHNOLOGIES USED</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="border border-white/15 bg-[#08090D] px-3.5 py-2 font-mono text-xs text-[#F4F4F4]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="border border-white/12 bg-[#10131B] p-6 lg:col-span-7">
              <div className="mb-4 flex items-center gap-2 font-mono text-xs tracking-[0.18em] text-[#A6FF4D]">
                <CheckCircle2 className="h-4 w-4" />
                <span>15 // LESSONS LEARNED</span>
              </div>
              <ul className="space-y-3">
                {project.lessonsLearned.map((lesson) => (
                  <li key={lesson} className="flex items-start gap-3 text-sm text-[#F4F4F4]/90">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-[#A6FF4D]" />
                    <span>{lesson}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Next / Previous Project Navigation */}
        <nav
          aria-label="Project sequence navigation"
          className="grid grid-cols-1 gap-4 border-t border-white/10 pt-10 sm:grid-cols-2"
        >
          <Link
            to={`/project/${prevProject.slug}`}
            onClick={playTick}
            className="group flex items-center justify-between border border-white/12 bg-[#10131B] p-6 transition-colors hover:border-[#6B7CFF]"
          >
            <div>
              <p className="font-mono text-[10px] tracking-[0.18em] text-[#8B909C]">
                PREVIOUS WORLD
              </p>
              <p className="mt-1 font-display text-xl font-bold text-[#F4F4F4] group-hover:text-[#6B7CFF]">
                {prevProject.title}
              </p>
            </div>
            <ArrowLeft className="h-5 w-5 text-[#8B909C] transition-transform group-hover:-translate-x-1 group-hover:text-[#6B7CFF]" />
          </Link>

          <Link
            to={`/project/${nextProject.slug}`}
            onClick={playTick}
            className="group flex items-center justify-between border border-white/12 bg-[#10131B] p-6 text-right transition-colors hover:border-[#A6FF4D]"
          >
            <ArrowRight className="h-5 w-5 text-[#8B909C] transition-transform group-hover:translate-x-1 group-hover:text-[#A6FF4D]" />
            <div>
              <p className="font-mono text-[10px] tracking-[0.18em] text-[#8B909C]">NEXT WORLD</p>
              <p className="mt-1 font-display text-xl font-bold text-[#F4F4F4] group-hover:text-[#A6FF4D]">
                {nextProject.title}
              </p>
            </div>
          </Link>
        </nav>
      </div>

      {/* Gallery Fullscreen Lightbox */}
      <AnimatePresence>
        {lightboxIdx !== null && project.gallery[lightboxIdx] && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[85] flex flex-col justify-between bg-[#08090D]/95 p-4 backdrop-blur-lg sm:p-8"
            role="dialog"
            aria-modal="true"
            aria-label={project.gallery[lightboxIdx].title}
          >
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <span className="font-mono text-xs text-[#A6FF4D]">
                {project.title} // {project.gallery[lightboxIdx].title}
              </span>
              <button
                type="button"
                onClick={() => setLightboxIdx(null)}
                aria-label="Close fullscreen gallery"
                className="flex h-10 w-10 items-center justify-center border border-white/20 text-[#F4F4F4] hover:border-[#A6FF4D] hover:text-[#A6FF4D]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="relative my-4 flex flex-1 items-center justify-center">
              <button
                type="button"
                onClick={() =>
                  setLightboxIdx((lightboxIdx - 1 + project.gallery.length) % project.gallery.length)
                }
                aria-label="Previous screenshot"
                className="absolute left-2 z-10 flex h-11 w-11 items-center justify-center border border-white/20 bg-[#10131B] text-[#F4F4F4] hover:border-[#A6FF4D]"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <img
                src={project.gallery[lightboxIdx].imageUrl}
                alt={project.gallery[lightboxIdx].title}
                className="max-h-[70vh] max-w-full border border-white/12 object-contain"
              />
              <button
                type="button"
                onClick={() => setLightboxIdx((lightboxIdx + 1) % project.gallery.length)}
                aria-label="Next screenshot"
                className="absolute right-2 z-10 flex h-11 w-11 items-center justify-center border border-white/20 bg-[#10131B] text-[#F4F4F4] hover:border-[#A6FF4D]"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>

            <p className="text-center text-sm text-[#8B909C]">
              {project.gallery[lightboxIdx].caption}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
};
