import React, { useEffect, useState } from 'react';
import { useReducedMotionPref } from '../hooks/useReducedMotionPref';

export const CustomCursor: React.FC = () => {
  const [enabled, setEnabled] = useState(false);
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [ringPos, setRingPos] = useState({ x: -100, y: -100 });
  const [hoverLabel, setHoverLabel] = useState<string | null>(null);
  const [isPressed, setIsPressed] = useState(false);
  const reducedMotion = useReducedMotionPref();

  useEffect(() => {
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    if (!isFinePointer || reducedMotion) {
      document.body.classList.remove('custom-cursor-active');
      setEnabled(false);
      return;
    }

    setEnabled(true);
    document.body.classList.add('custom-cursor-active');

    let targetX = -100;
    let targetY = -100;
    let currentX = -100;
    let currentY = -100;
    let rafId = 0;

    const onMove = (e: MouseEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
      setPos({ x: targetX, y: targetY });

      const target = e.target as HTMLElement | null;
      const cursorEl = target?.closest('[data-cursor]') as HTMLElement | null;
      const interactiveEl = target?.closest('a, button, input, textarea, select') as HTMLElement | null;

      if (cursorEl) {
        setHoverLabel(cursorEl.getAttribute('data-cursor') || 'SELECT');
      } else if (interactiveEl) {
        setHoverLabel('');
      } else {
        setHoverLabel(null);
      }
    };

    const onDown = () => setIsPressed(true);
    const onUp = () => setIsPressed(false);

    const animateRing = () => {
      currentX += (targetX - currentX) * 0.18;
      currentY += (targetY - currentY) * 0.18;
      setRingPos({ x: currentX, y: currentY });
      rafId = requestAnimationFrame(animateRing);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    window.addEventListener('mousedown', onDown);
    window.addEventListener('mouseup', onUp);
    rafId = requestAnimationFrame(animateRing);

    return () => {
      document.body.classList.remove('custom-cursor-active');
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mousedown', onDown);
      window.removeEventListener('mouseup', onUp);
      cancelAnimationFrame(rafId);
    };
  }, [reducedMotion]);

  if (!enabled) return null;

  const isHovering = hoverLabel !== null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[90] overflow-hidden" aria-hidden="true">
      {/* Center reticle dot */}
      <div
        className="fixed h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#A6FF4D]"
        style={{
          left: `${pos.x}px`,
          top: `${pos.y}px`,
        }}
      />

      {/* Outer HUD ring */}
      <div
        className={`fixed flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border transition-all duration-150 ${
          isPressed
            ? 'h-7 w-7 border-[#A6FF4D] bg-[#A6FF4D]/15'
            : isHovering
              ? 'h-12 w-12 border-[#A6FF4D]/80 bg-[#A6FF4D]/10'
              : 'h-8 w-8 border-white/35'
        }`}
        style={{
          left: `${ringPos.x}px`,
          top: `${ringPos.y}px`,
        }}
      >
        {hoverLabel && (
          <span className="font-mono text-[9px] font-semibold tracking-[0.15em] text-[#A6FF4D]">
            {hoverLabel}
          </span>
        )}
      </div>
    </div>
  );
};
