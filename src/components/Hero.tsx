import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ArrowDownRight, Volume2, VolumeX, Compass, Gamepad2 } from 'lucide-react';
import { HeroScene3D } from './HeroScene3D';
import { MagneticButton } from './MagneticButton';
import { useSound } from '../context/SoundContext';
import { useReducedMotionPref } from '../hooks/useReducedMotionPref';
import { PROFILE_DATA } from '../data/profile';

export const Hero: React.FC = () => {
  const heroRef = useRef<HTMLElement>(null);
  const { ambientPlaying, toggleAmbient, playTick } = useSound();
  const reducedMotion = useReducedMotionPref();

  useEffect(() => {
    if (reducedMotion || !heroRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.hero-reveal', {
        y: 32,
        opacity: 0,
        duration: 0.9,
        stagger: 0.1,
        ease: 'power3.out',
        delay: 0.15,
      });

      gsap.from('.hero-hud', {
        opacity: 0,
        y: 12,
        duration: 0.7,
        stagger: 0.08,
        ease: 'power2.out',
        delay: 0.45,
      });
    }, heroRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  const scrollToSection = (id: string) => {
    playTick();
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative flex min-h-screen w-full flex-col justify-between overflow-hidden bg-[#08090D] pb-8 pt-24 sm:pb-12 sm:pt-28"
    >
      {/* 3D Interactive Game Environment */}
      <HeroScene3D />

      {/* Atmospheric Vignette & Subtle Scanlines */}
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#08090D] via-[#08090D]/35 to-[#08090D]/70"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#08090D]/90 via-[#08090D]/40 to-transparent"
        aria-hidden="true"
      />
      <div className="scanlines pointer-events-none absolute inset-0 opacity-25" aria-hidden="true" />

      {/* Top Floating HUD Telemetry Row */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-wrap items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <div className="hero-hud flex items-center gap-3 border border-white/10 bg-[#10131B]/75 px-3.5 py-2 backdrop-blur-md">
          <span className="h-2 w-2 animate-pulse bg-[#A6FF4D]" />
          <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#F4F4F4]">
            SYSTEM ACTIVE // {PROFILE_DATA.brandName}
          </span>
        </div>

        <div className="hero-hud hidden items-center gap-6 font-mono text-[11px] tracking-[0.18em] text-[#8B909C] md:flex">
          <span>SECTOR: 00-ORIGIN</span>
          <span>ELEVATION: 1420M</span>
          <button
            type="button"
            onClick={toggleAmbient}
            className="flex items-center gap-2 text-[#F4F4F4] transition-colors hover:text-[#A6FF4D]"
          >
            {ambientPlaying ? (
              <>
                <Volume2 className="h-3.5 w-3.5 text-[#A6FF4D]" />
                <span>AMBIENT: STREAMING</span>
              </>
            ) : (
              <>
                <VolumeX className="h-3.5 w-3.5 text-[#8B909C]" />
                <span>AMBIENT: MUTED</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Main Hero Copy */}
      <div className="relative z-10 mx-auto my-auto w-full max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="max-w-4xl">
          <p className="hero-reveal mb-5 inline-flex items-center gap-2 border border-[#6B7CFF]/40 bg-[#6B7CFF]/10 px-3 py-1 font-mono text-xs tracking-[0.2em] text-[#6B7CFF]">
            <Compass className="h-3.5 w-3.5" />
            INTERACTIVE PORTFOLIO EXPERIENCE
          </p>

          <h1 className="hero-reveal font-display text-4xl font-bold uppercase leading-[0.98] tracking-tight text-[#F4F4F4] sm:text-6xl md:text-7xl lg:text-[5.25rem]">
            DESIGNING WORLDS.
            <br />
            <span className="text-[#A6FF4D]">CREATING</span> EXPERIENCES.
          </h1>

          <p className="hero-reveal mt-6 max-w-2xl font-mono text-sm tracking-[0.12em] text-[#8B909C] sm:text-base">
            Game Designer | World Builder | Interactive Storyteller
          </p>

          <p className="hero-reveal mt-4 max-w-xl text-base leading-relaxed text-[#F4F4F4]/80">
            Crafting atmospheric environments, kinetic combat loops, and diegetic interfaces where
            every frame invites exploration.
          </p>

          {/* CTA Buttons */}
          <div className="hero-reveal mt-10 flex flex-wrap items-center gap-4">
            <MagneticButton
              onClick={() => scrollToSection('about')}
              cursorLabel="ENTER"
              className="group inline-flex items-center gap-3 bg-[#A6FF4D] px-6 py-3.5 font-mono text-xs font-semibold tracking-[0.18em] text-[#08090D] transition-all hover:bg-[#b8ff70] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F4F4F4]"
            >
              <span>EXPLORE MY WORLD</span>
              <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </MagneticButton>

            <MagneticButton
              onClick={() => scrollToSection('projects')}
              cursorLabel="INSPECT"
              className="inline-flex items-center gap-3 border border-white/25 bg-[#10131B]/80 px-6 py-3.5 font-mono text-xs font-semibold tracking-[0.18em] text-[#F4F4F4] backdrop-blur-md transition-colors hover:border-[#6B7CFF] hover:text-[#6B7CFF] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A6FF4D]"
            >
              <Gamepad2 className="h-4 w-4" />
              <span>VIEW PROJECTS</span>
            </MagneticButton>
          </div>
        </div>
      </div>

      {/* Bottom Scroll Indicator & Floating HUD Card */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl items-end justify-between gap-6 px-4 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={() => scrollToSection('about')}
          className="hero-hud group flex items-center gap-3 font-mono text-xs tracking-[0.2em] text-[#8B909C] transition-colors hover:text-[#A6FF4D]"
        >
          <span className="flex h-8 w-5 items-start justify-center rounded-full border border-white/25 p-1 group-hover:border-[#A6FF4D]">
            <span className="h-2 w-1 animate-bounce rounded-full bg-[#A6FF4D]" />
          </span>
          <span>SCROLL TO DESCEND</span>
        </button>

        <div className="hero-hud hud-frame hidden bg-[#10131B]/80 px-4 py-3 backdrop-blur-md sm:block">
          <p className="font-mono text-[10px] tracking-[0.2em] text-[#8B909C]">
            ACTIVE DIRECTIVES
          </p>
          <div className="mt-1.5 flex items-center gap-4 font-mono text-xs text-[#F4F4F4]">
            <span>06 CONCEPT WORLDS</span>
            <span className="text-white/25">|</span>
            <button
              type="button"
              onClick={() => scrollToSection('game-lab')}
              className="text-[#A6FF4D] underline-offset-4 hover:underline"
            >
              PLAY MINI-GAME →
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
