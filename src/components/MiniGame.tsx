import React, { useEffect, useRef, useState, useCallback } from 'react';
import {
  Play,
  RotateCcw,
  Volume2,
  VolumeX,
  ArrowUp,
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  Shield,
  Zap,
  Timer,
} from 'lucide-react';
import { soundEngine } from '../utils/audio';

type GameStatus = 'start' | 'playing' | 'won' | 'lost';

interface Entity {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
}

const ARENA_W = 840;
const ARENA_H = 460;
const TARGET_CORES = 10;
const INITIAL_TIME = 45;
const INITIAL_SHIELDS = 3;

export const MiniGame: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const keysRef = useRef<Record<string, boolean>>({});
  const touchDirRef = useRef<{ dx: number; dy: number }>({ dx: 0, dy: 0 });

  const [status, setStatus] = useState<GameStatus>('start');
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(INITIAL_TIME);
  const [shields, setShields] = useState(INITIAL_SHIELDS);
  const [sfxMuted, setSfxMuted] = useState(false);
  const [endReason, setEndReason] = useState('');

  const stateRef = useRef({
    status: 'start' as GameStatus,
    player: { x: ARENA_W / 2, y: ARENA_H / 2, vx: 0, vy: 0, r: 13 },
    invulnUntil: 0,
    orb: { x: 160, y: 120, r: 10 },
    hazards: [] as Entity[],
    particles: [] as { x: number; y: number; vx: number; vy: number; life: number; color: string }[],
    score: 0,
    shields: INITIAL_SHIELDS,
    timeLeft: INITIAL_TIME,
  });

  const spawnOrb = useCallback((px: number, py: number) => {
    let ox = 60 + Math.random() * (ARENA_W - 120);
    let oy = 60 + Math.random() * (ARENA_H - 120);
    // Keep orb reasonably away from player on spawn
    if (Math.hypot(ox - px, oy - py) < 120) {
      ox = px < ARENA_W / 2 ? ARENA_W - 110 : 110;
      oy = py < ARENA_H / 2 ? ARENA_H - 90 : 90;
    }
    stateRef.current.orb = { x: ox, y: oy, r: 10 };
  }, []);

  const initGame = useCallback(() => {
    const hazards: Entity[] = [
      { x: 140, y: 100, vx: 155, vy: 120, r: 14 },
      { x: ARENA_W - 140, y: 110, vx: -165, vy: 135, r: 14 },
      { x: 170, y: ARENA_H - 100, vx: 145, vy: -145, r: 15 },
      { x: ARENA_W - 160, y: ARENA_H - 90, vx: -135, vy: -155, r: 14 },
    ];

    stateRef.current = {
      status: 'playing',
      player: { x: ARENA_W / 2, y: ARENA_H / 2, vx: 0, vy: 0, r: 13 },
      invulnUntil: performance.now() + 900,
      orb: { x: 180, y: 140, r: 10 },
      hazards,
      particles: [],
      score: 0,
      shields: INITIAL_SHIELDS,
      timeLeft: INITIAL_TIME,
    };

    spawnOrb(ARENA_W / 2, ARENA_H / 2);
    setScore(0);
    setShields(INITIAL_SHIELDS);
    setTimeLeft(INITIAL_TIME);
    setEndReason('');
    setStatus('playing');
    soundEngine.playUiTick();
  }, [spawnOrb]);

  const toggleMute = () => {
    const nextMuted = !sfxMuted;
    setSfxMuted(nextMuted);
    soundEngine.setSfxEnabled(!nextMuted);
  };

  // Keyboard listeners (only intercepts arrow keys while playing)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const k = e.key.toLowerCase();
      if (['arrowup', 'arrowdown', 'arrowleft', 'arrowright'].includes(k)) {
        if (stateRef.current.status === 'playing') {
          e.preventDefault();
        }
      }
      keysRef.current[k] = true;
    };

    const onKeyUp = (e: KeyboardEvent) => {
      keysRef.current[e.key.toLowerCase()] = false;
    };

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
    };
  }, []);

  // Main Canvas Game Loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let lastTime = performance.now();

    const spawnBurst = (x: number, y: number, color: string) => {
      for (let i = 0; i < 14; i++) {
        const angle = (Math.PI * 2 * i) / 14 + Math.random() * 0.3;
        const speed = 70 + Math.random() * 140;
        stateRef.current.particles.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          life: 0.45,
          color,
        });
      }
    };

    const loop = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      const g = stateRef.current;

      if (g.status === 'playing') {
        // Timer countdown
        g.timeLeft = Math.max(0, g.timeLeft - dt);
        setTimeLeft(Math.ceil(g.timeLeft));

        if (g.timeLeft <= 0) {
          g.status = 'lost';
          setStatus('lost');
          setEndReason('Sector stabilization window expired.');
          soundEngine.playHazardHit();
        }

        // Player Input
        let ix = touchDirRef.current.dx;
        let iy = touchDirRef.current.dy;
        const keys = keysRef.current;
        if (keys['w'] || keys['arrowup']) iy -= 1;
        if (keys['s'] || keys['arrowdown']) iy += 1;
        if (keys['a'] || keys['arrowleft']) ix -= 1;
        if (keys['d'] || keys['arrowright']) ix += 1;

        const mag = Math.hypot(ix, iy);
        if (mag > 0) {
          ix /= mag;
          iy /= mag;
        }

        const speed = 290;
        g.player.x = Math.max(g.player.r + 12, Math.min(ARENA_W - g.player.r - 12, g.player.x + ix * speed * dt));
        g.player.y = Math.max(g.player.r + 12, Math.min(ARENA_H - g.player.r - 12, g.player.y + iy * speed * dt));

        // Update Hazards
        g.hazards.forEach((h) => {
          h.x += h.vx * dt;
          h.y += h.vy * dt;
          if (h.x - h.r < 12 || h.x + h.r > ARENA_W - 12) {
            h.vx *= -1;
            h.x = Math.max(h.r + 12, Math.min(ARENA_W - h.r - 12, h.x));
          }
          if (h.y - h.r < 12 || h.y + h.r > ARENA_H - 12) {
            h.vy *= -1;
            h.y = Math.max(h.r + 12, Math.min(ARENA_H - h.r - 12, h.y));
          }

          // Check Collision with Player
          if (now > g.invulnUntil) {
            const dist = Math.hypot(g.player.x - h.x, g.player.y - h.y);
            if (dist < g.player.r + h.r - 2) {
              g.shields -= 1;
              g.invulnUntil = now + 1100;
              setShields(g.shields);
              spawnBurst(g.player.x, g.player.y, '#FF5E7E');
              soundEngine.playHazardHit();

              if (g.shields <= 0) {
                g.status = 'lost';
                setStatus('lost');
                setEndReason('Drone hull integrity compromised by sentinels.');
              }
            }
          }
        });

        // Check Orb Collection
        const orbDist = Math.hypot(g.player.x - g.orb.x, g.player.y - g.orb.y);
        if (orbDist < g.player.r + g.orb.r + 4) {
          g.score += 1;
          setScore(g.score);
          spawnBurst(g.orb.x, g.orb.y, '#A6FF4D');

          if (g.score >= TARGET_CORES) {
            g.status = 'won';
            setStatus('won');
            soundEngine.playWinFanfare();
          } else {
            soundEngine.playOrbCollect();
            spawnOrb(g.player.x, g.player.y);
            // Gradually escalate challenge slightly at 5 cores
            if (g.score === 5 && g.hazards.length < 5) {
              g.hazards.push({ x: 80, y: ARENA_H / 2, vx: 185, vy: 140, r: 13 });
            }
          }
        }
      }

      // Update Particles
      g.particles = g.particles
        .map((p) => ({
          ...p,
          x: p.x + p.vx * dt,
          y: p.y + p.vy * dt,
          life: p.life - dt,
        }))
        .filter((p) => p.life > 0);

      // Render Frame
      ctx.fillStyle = '#08090D';
      ctx.fillRect(0, 0, ARENA_W, ARENA_H);

      // Subtle tactical grid
      ctx.strokeStyle = 'rgba(107, 124, 255, 0.08)';
      ctx.lineWidth = 1;
      for (let gx = 0; gx <= ARENA_W; gx += 42) {
        ctx.beginPath();
        ctx.moveTo(gx, 0);
        ctx.lineTo(gx, ARENA_H);
        ctx.stroke();
      }
      for (let gy = 0; gy <= ARENA_H; gy += 42) {
        ctx.beginPath();
        ctx.moveTo(0, gy);
        ctx.lineTo(ARENA_W, gy);
        ctx.stroke();
      }

      // Arena perimeter frame
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.14)';
      ctx.strokeRect(10, 10, ARENA_W - 20, ARENA_H - 20);

      // Draw Energy Core (Orb)
      const pulse = 1 + Math.sin(now * 0.008) * 0.18;
      ctx.save();
      ctx.translate(g.orb.x, g.orb.y);
      ctx.fillStyle = 'rgba(166, 255, 77, 0.18)';
      ctx.beginPath();
      ctx.arc(0, 0, g.orb.r * 2.1 * pulse, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#A6FF4D';
      ctx.beginPath();
      ctx.arc(0, 0, g.orb.r, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // Draw Sentinel Hazards
      g.hazards.forEach((h) => {
        ctx.save();
        ctx.translate(h.x, h.y);
        ctx.rotate(now * 0.003);
        ctx.strokeStyle = '#FF5E7E';
        ctx.lineWidth = 2;
        ctx.fillStyle = 'rgba(255, 94, 126, 0.16)';
        ctx.beginPath();
        ctx.rect(-h.r, -h.r, h.r * 2, h.r * 2);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#FF5E7E';
        ctx.beginPath();
        ctx.arc(0, 0, 4, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      });

      // Draw Player Drone
      const blinking = now < g.invulnUntil && Math.floor(now / 90) % 2 === 0;
      if (!blinking) {
        ctx.save();
        ctx.translate(g.player.x, g.player.y);
        ctx.strokeStyle = '#6B7CFF';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(0, 0, g.player.r + 5, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = '#F4F4F4';
        ctx.beginPath();
        ctx.arc(0, 0, g.player.r, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#A6FF4D';
        ctx.beginPath();
        ctx.arc(0, 0, 5, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // Draw Particles
      g.particles.forEach((p) => {
        ctx.globalAlpha = Math.max(0, p.life * 2);
        ctx.fillStyle = p.color;
        ctx.fillRect(p.x - 2, p.y - 2, 4, 4);
      });
      ctx.globalAlpha = 1;

      rafId = requestAnimationFrame(loop);
    };

    rafId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(rafId);
  }, [spawnOrb]);

  const bindTouchDir = (dx: number, dy: number) => ({
    onPointerDown: () => {
      touchDirRef.current = { dx, dy };
    },
    onPointerUp: () => {
      touchDirRef.current = { dx: 0, dy: 0 };
    },
    onPointerLeave: () => {
      touchDirRef.current = { dx: 0, dy: 0 };
    },
    onPointerCancel: () => {
      touchDirRef.current = { dx: 0, dy: 0 };
    },
  });

  return (
    <section
      id="game-lab"
      className="relative border-t border-white/10 bg-[#10131B]/50 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-10 flex flex-col justify-between gap-6 border-b border-white/10 pb-8 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs tracking-[0.22em] text-[#A6FF4D]">
              03 // INTERACTIVE GAME LAB
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#F4F4F4] sm:text-5xl">
              PLAY SOMETHING.
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#8B909C] sm:text-base">
              Sector Sweep — Pilot the recon drone with <kbd className="border border-white/20 px-1.5 py-0.5 font-mono text-xs text-[#F4F4F4]">WASD</kbd> or{' '}
              <kbd className="border border-white/20 px-1.5 py-0.5 font-mono text-xs text-[#F4F4F4]">Arrow Keys</kbd> (or touch controls below), harvest {TARGET_CORES} lime energy cores, and evade patrolling sentinels.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={toggleMute}
              aria-label={sfxMuted ? 'Unmute game sound effects' : 'Mute game sound effects'}
              className="flex items-center gap-2 border border-white/15 bg-[#08090D] px-4 py-2 font-mono text-xs tracking-[0.14em] text-[#F4F4F4] transition-colors hover:border-[#A6FF4D]"
            >
              {sfxMuted ? (
                <>
                  <VolumeX className="h-4 w-4 text-[#8B909C]" />
                  <span>SFX MUTED</span>
                </>
              ) : (
                <>
                  <Volume2 className="h-4 w-4 text-[#A6FF4D]" />
                  <span>SFX ACTIVE</span>
                </>
              )}
            </button>

            {status === 'playing' && (
              <button
                type="button"
                onClick={initGame}
                className="flex items-center gap-2 border border-white/15 bg-[#08090D] px-4 py-2 font-mono text-xs tracking-[0.14em] text-[#F4F4F4] hover:border-[#6B7CFF]"
              >
                <RotateCcw className="h-4 w-4" />
                <span>RESTART</span>
              </button>
            )}
          </div>
        </div>

        {/* Game Telemetry HUD Bar */}
        <div className="hud-frame bg-[#08090D]">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 bg-[#10131B] px-5 py-3.5">
            <div className="flex items-center gap-6 font-mono text-xs">
              <span className="flex items-center gap-2 text-[#A6FF4D]">
                <Zap className="h-4 w-4" />
                CORES: {score} / {TARGET_CORES}
              </span>
              <span className="flex items-center gap-2 text-[#F4F4F4]">
                <Timer className="h-4 w-4 text-[#6B7CFF]" />
                TIME: {String(timeLeft).padStart(2, '0')}S
              </span>
            </div>

            <div className="flex items-center gap-2 font-mono text-xs">
              <Shield className="h-4 w-4 text-[#6B7CFF]" />
              <span className="text-[#8B909C]">SHIELDS:</span>
              <div className="flex gap-1.5">
                {Array.from({ length: INITIAL_SHIELDS }).map((_, i) => (
                  <span
                    key={i}
                    className={`h-2.5 w-5 transition-colors ${
                      i < shields ? 'bg-[#A6FF4D]' : 'bg-white/10'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Canvas Viewport */}
          <div className="relative aspect-[840/460] w-full overflow-hidden">
            <canvas
              ref={canvasRef}
              width={ARENA_W}
              height={ARENA_H}
              className="h-full w-full block"
              aria-label="Sector Sweep playable mini-game arena"
            />

            {/* Start / Win / Lose Overlays */}
            {status !== 'playing' && (
              <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#08090D]/85 p-6 text-center backdrop-blur-sm">
                {status === 'start' && (
                  <>
                    <p className="font-mono text-xs tracking-[0.22em] text-[#A6FF4D]">
                      PLAYABLE PROTOTYPE // V1.0
                    </p>
                    <h3 className="mt-2 font-display text-3xl font-bold text-[#F4F4F4] sm:text-4xl">
                      SECTOR SWEEP
                    </h3>
                    <p className="mt-3 max-w-md text-sm text-[#8B909C]">
                      Collect {TARGET_CORES} energy cores within {INITIAL_TIME} seconds. Sentinel
                      drones patrol the chamber—avoid contact to preserve shields.
                    </p>
                    <button
                      type="button"
                      onClick={initGame}
                      className="mt-6 inline-flex items-center gap-3 bg-[#A6FF4D] px-7 py-3.5 font-mono text-xs font-semibold tracking-[0.18em] text-[#08090D] transition-transform hover:scale-105"
                    >
                      <Play className="h-4 w-4" />
                      LAUNCH SIMULATION
                    </button>
                  </>
                )}

                {status === 'won' && (
                  <>
                    <p className="font-mono text-xs tracking-[0.22em] text-[#A6FF4D]">
                      MISSION COMPLETE
                    </p>
                    <h3 className="mt-2 font-display text-3xl font-bold text-[#F4F4F4] sm:text-4xl">
                      SECTOR STABILIZED
                    </h3>
                    <p className="mt-3 font-mono text-sm text-[#8B909C]">
                      ALL {TARGET_CORES} CORES HARVESTED WITH {timeLeft}S REMAINING
                    </p>
                    <button
                      type="button"
                      onClick={initGame}
                      className="mt-6 inline-flex items-center gap-3 bg-[#A6FF4D] px-7 py-3.5 font-mono text-xs font-semibold tracking-[0.18em] text-[#08090D] hover:bg-[#b8ff70]"
                    >
                      <RotateCcw className="h-4 w-4" />
                      PLAY AGAIN
                    </button>
                  </>
                )}

                {status === 'lost' && (
                  <>
                    <p className="font-mono text-xs tracking-[0.22em] text-[#FF5E7E]">
                      SIMULATION FAILED
                    </p>
                    <h3 className="mt-2 font-display text-3xl font-bold text-[#F4F4F4] sm:text-4xl">
                      SIGNAL LOST
                    </h3>
                    <p className="mt-2 text-sm text-[#8B909C]">{endReason}</p>
                    <p className="mt-1 font-mono text-xs text-[#F4F4F4]">
                      CORES COLLECTED: {score} / {TARGET_CORES}
                    </p>
                    <button
                      type="button"
                      onClick={initGame}
                      className="mt-6 inline-flex items-center gap-3 border border-[#A6FF4D] bg-[#A6FF4D]/15 px-7 py-3.5 font-mono text-xs font-semibold tracking-[0.18em] text-[#A6FF4D] hover:bg-[#A6FF4D] hover:text-[#08090D]"
                    >
                      <RotateCcw className="h-4 w-4" />
                      RETRY SECTOR
                    </button>
                  </>
                )}
              </div>
            )}
          </div>

          {/* Mobile & Touch Controls */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 bg-[#10131B] px-5 py-4">
            <p className="font-mono text-[11px] text-[#8B909C]">
              DESKTOP: WASD / ARROWS &nbsp;•&nbsp; TOUCH: HOLD DIRECTIONAL PADS
            </p>

            <div className="flex items-center gap-2 select-none" aria-label="Touch directional controls">
              <button
                type="button"
                aria-label="Move Left"
                {...bindTouchDir(-1, 0)}
                className="flex h-11 w-11 items-center justify-center border border-white/20 bg-[#08090D] text-[#F4F4F4] active:border-[#A6FF4D] active:bg-[#A6FF4D]/20"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
              <div className="flex flex-col gap-2">
                <button
                  type="button"
                  aria-label="Move Up"
                  {...bindTouchDir(0, -1)}
                  className="flex h-11 w-11 items-center justify-center border border-white/20 bg-[#08090D] text-[#F4F4F4] active:border-[#A6FF4D] active:bg-[#A6FF4D]/20"
                >
                  <ArrowUp className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  aria-label="Move Down"
                  {...bindTouchDir(0, 1)}
                  className="flex h-11 w-11 items-center justify-center border border-white/20 bg-[#08090D] text-[#F4F4F4] active:border-[#A6FF4D] active:bg-[#A6FF4D]/20"
                >
                  <ArrowDown className="h-4 w-4" />
                </button>
              </div>
              <button
                type="button"
                aria-label="Move Right"
                {...bindTouchDir(1, 0)}
                className="flex h-11 w-11 items-center justify-center border border-white/20 bg-[#08090D] text-[#F4F4F4] active:border-[#A6FF4D] active:bg-[#A6FF4D]/20"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
