import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Hero } from '../components/Hero';
import { About } from '../components/About';
import { ProjectsShowcase } from '../components/ProjectsShowcase';
import { MiniGame } from '../components/MiniGame';
import { Process } from '../components/Process';
import { Skills } from '../components/Skills';
import { BehindTheScenes } from '../components/BehindTheScenes';
import { Contact } from '../components/Contact';

export const Home: React.FC = () => {
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const id = location.hash.replace('#', '');
      setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
      }, 120);
    }
  }, [location.hash]);

  return (
    <main>
      <Hero />
      <About />
      <ProjectsShowcase />
      <MiniGame />
      <Process />
      <Skills />
      <BehindTheScenes />
      <Contact />
    </main>
  );
};
