import React, { createContext, useContext, useState, useCallback } from 'react';
import { soundEngine } from '../utils/audio';

interface SoundContextValue {
  ambientPlaying: boolean;
  sfxEnabled: boolean;
  toggleAmbient: () => void;
  toggleSfx: () => void;
  playTick: () => void;
}

const SoundContext = createContext<SoundContextValue | undefined>(undefined);

export const SoundProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [ambientPlaying, setAmbientPlaying] = useState(false);
  const [sfxEnabled, setSfxEnabled] = useState(true);

  const toggleAmbient = useCallback(() => {
    const next = soundEngine.toggleAmbient();
    setAmbientPlaying(next);
  }, []);

  const toggleSfx = useCallback(() => {
    setSfxEnabled((prev) => {
      const next = !prev;
      soundEngine.setSfxEnabled(next);
      return next;
    });
  }, []);

  const playTick = useCallback(() => {
    soundEngine.playUiTick();
  }, []);

  return (
    <SoundContext.Provider
      value={{
        ambientPlaying,
        sfxEnabled,
        toggleAmbient,
        toggleSfx,
        playTick,
      }}
    >
      {children}
    </SoundContext.Provider>
  );
};

export function useSound(): SoundContextValue {
  const ctx = useContext(SoundContext);
  if (!ctx) {
    throw new Error('useSound must be used within a SoundProvider');
  }
  return ctx;
}
