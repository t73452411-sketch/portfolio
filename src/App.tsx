import React, { useState, Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { SoundProvider } from './context/SoundContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { CustomCursor } from './components/CustomCursor';
import { Loader } from './components/Loader';
import { Home } from './pages/Home';

const ProjectDetails = lazy(() =>
  import('./pages/ProjectDetails').then((m) => ({ default: m.ProjectDetails }))
);

const AnimatedRoutes: React.FC = () => {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.25 }}
      >
        <Suspense
          fallback={
            <div className="flex min-h-screen items-center justify-center bg-[#08090D] font-mono text-xs tracking-[0.2em] text-[#A6FF4D]">
              LOADING SECTOR...
            </div>
          }
        >
          <Routes location={location}>
            <Route path="/" element={<Home />} />
            <Route path="/project/:slug" element={<ProjectDetails />} />
            <Route path="*" element={<Home />} />
          </Routes>
        </Suspense>
      </motion.div>
    </AnimatePresence>
  );
};

export const App: React.FC = () => {
  const [loaded, setLoaded] = useState<boolean>(() => {
    if (typeof window === 'undefined') return true;
    return sessionStorage.getItem('bts_loaded') === '1';
  });

  const handleLoadComplete = () => {
    sessionStorage.setItem('bts_loaded', '1');
    setLoaded(true);
  };

  return (
    <SoundProvider>
      <BrowserRouter>
        <div className="relative min-h-screen bg-[#08090D] text-[#F4F4F4]">
          {/* Subtle atmospheric film grain */}
          <div className="film-grain fixed inset-0 z-[70]" aria-hidden="true" />

          {!loaded && <Loader onComplete={handleLoadComplete} />}
          <CustomCursor />
          <Navbar />
          <AnimatedRoutes />
          <Footer />
        </div>
      </BrowserRouter>
    </SoundProvider>
  );
};

export default App;
