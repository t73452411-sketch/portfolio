import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Volume2, VolumeX, Menu, X } from 'lucide-react';
import { PROFILE_DATA } from '../data/profile';
import { useActiveSection } from '../hooks/useActiveSection';
import { useSound } from '../context/SoundContext';

const NAV_ITEMS = [
  { id: 'home', label: 'HOME' },
  { id: 'about', label: 'ABOUT' },
  { id: 'projects', label: 'PROJECTS' },
  { id: 'game-lab', label: 'GAME LAB' },
  { id: 'process', label: 'PROCESS' },
  { id: 'contact', label: 'CONTACT' },
];

const TRACKED_SECTIONS = ['home', 'about', 'projects', 'game-lab', 'process', 'skills', 'behind-the-scenes', 'contact'];

export const Navbar: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const activeSection = useActiveSection(TRACKED_SECTIONS);
  const { ambientPlaying, toggleAmbient, playTick } = useSound();

  const isHome = location.pathname === '/';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleNavClick = (id: string) => {
    playTick();
    setMobileOpen(false);

    if (!isHome) {
      navigate(`/#${id}`);
      return;
    }

    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <header
        className={`fixed left-0 right-0 top-0 z-50 transition-all duration-300 ${
          scrolled || !isHome
            ? 'border-b border-white/10 bg-[#08090D]/85 backdrop-blur-md'
            : 'bg-gradient-to-b from-[#08090D]/80 to-transparent'
        }`}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          {/* Logo / Monogram */}
          <button
            type="button"
            onClick={() => handleNavClick('home')}
            className="group flex items-center gap-3 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A6FF4D]"
            aria-label="Go to Home"
          >
            <span className="flex h-9 w-9 items-center justify-center border border-[#A6FF4D]/50 bg-[#10131B] font-mono text-xs font-semibold tracking-wider text-[#A6FF4D] transition-colors group-hover:bg-[#A6FF4D] group-hover:text-[#08090D]">
              PG
            </span>
            <div className="hidden sm:block">
              <p className="font-display text-xs font-bold tracking-[0.2em] text-[#F4F4F4]">
                {PROFILE_DATA.brandName}
              </p>
              <p className="font-mono text-[10px] tracking-[0.18em] text-[#8B909C]">
                {PROFILE_DATA.monogram} // HUD
              </p>
            </div>
          </button>

          {/* Desktop Nav */}
          <nav className="hidden items-center gap-1 md:flex" aria-label="Primary Navigation">
            {NAV_ITEMS.map((item) => {
              const isActive = isHome && activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className={`relative px-3.5 py-2 font-mono text-xs tracking-[0.16em] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A6FF4D] ${
                    isActive ? 'text-[#A6FF4D]' : 'text-[#8B909C] hover:text-[#F4F4F4]'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-bar"
                      className="absolute bottom-0 left-3.5 right-3.5 h-[2px] bg-[#A6FF4D]"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Right HUD Controls */}
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => {
                toggleAmbient();
              }}
              aria-label={ambientPlaying ? 'Mute ambient audio' : 'Play ambient audio'}
              aria-pressed={ambientPlaying}
              className={`flex items-center gap-2 border px-3 py-1.5 font-mono text-[11px] tracking-[0.14em] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A6FF4D] ${
                ambientPlaying
                  ? 'border-[#A6FF4D]/60 bg-[#A6FF4D]/10 text-[#A6FF4D]'
                  : 'border-white/15 bg-[#10131B]/70 text-[#8B909C] hover:border-white/35 hover:text-[#F4F4F4]'
              }`}
            >
              {ambientPlaying ? <Volume2 className="h-3.5 w-3.5" /> : <VolumeX className="h-3.5 w-3.5" />}
              <span className="hidden sm:inline">{ambientPlaying ? 'AUDIO ON' : 'AUDIO OFF'}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                playTick();
                setMobileOpen((prev) => !prev);
              }}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="flex h-9 w-9 items-center justify-center border border-white/15 bg-[#10131B] text-[#F4F4F4] transition-colors hover:border-[#A6FF4D] md:hidden"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Fullscreen Animated Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-[#08090D]/98 px-6 pb-10 pt-24 backdrop-blur-xl md:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
          >
            <div className="space-y-2">
              <p className="mb-4 font-mono text-[11px] tracking-[0.22em] text-[#8B909C]">
                SECTOR NAVIGATION
              </p>
              {NAV_ITEMS.map((item, idx) => {
                const isActive = isHome && activeSection === item.id;
                return (
                  <motion.button
                    key={item.id}
                    type="button"
                    initial={{ opacity: 0, x: -14 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.045 }}
                    onClick={() => handleNavClick(item.id)}
                    className={`flex w-full items-center justify-between border-b border-white/10 py-4 text-left font-display text-2xl font-semibold tracking-wide transition-colors ${
                      isActive ? 'text-[#A6FF4D]' : 'text-[#F4F4F4] hover:text-[#A6FF4D]'
                    }`}
                  >
                    <span>{item.label}</span>
                    <span className="font-mono text-xs text-[#8B909C]">0{idx + 1}</span>
                  </motion.button>
                );
              })}
            </div>

            <div className="border-t border-white/10 pt-6 font-mono text-xs text-[#8B909C]">
              <p className="text-[#F4F4F4]">{PROFILE_DATA.designerName}</p>
              <p className="mt-1">{PROFILE_DATA.roleTitle}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
