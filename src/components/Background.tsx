import { motion } from 'motion/react';

interface BackgroundProps {
  reducedMotion: boolean;
}

const PARTICLES = [
  { id: 1, left: '18%', top: '22%', size: 2, duration: 9, delay: 0 },
  { id: 2, left: '78%', top: '16%', size: 2.5, duration: 11, delay: 1.5 },
  { id: 3, left: '84%', top: '54%', size: 2, duration: 10, delay: 0.8 },
  { id: 4, left: '14%', top: '66%', size: 1.5, duration: 12, delay: 2.2 },
  { id: 5, left: '62%', top: '80%', size: 2, duration: 9.5, delay: 1.1 },
];

export function Background({ reducedMotion }: BackgroundProps) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#080808]"
    >
      {/* Top atmospheric crown light */}
      <div
        className="absolute -top-36 left-1/2 h-[460px] w-[760px] -translate-x-1/2 rounded-full opacity-90 blur-3xl"
        style={{
          background:
            'radial-gradient(closest-side, rgba(99, 102, 241, 0.13), rgba(139, 92, 246, 0.05) 55%, transparent 100%)',
        }}
      />

      {/* Ambient drifting indigo/blue aura */}
      <motion.div
        animate={
          reducedMotion
            ? undefined
            : {
                x: [0, 24, -16, 0],
                y: [0, -18, 14, 0],
                opacity: [0.45, 0.65, 0.45],
              }
        }
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute top-[28%] -left-32 h-[380px] w-[380px] rounded-full opacity-50 blur-3xl"
        style={{
          background:
            'radial-gradient(circle, rgba(59, 130, 246, 0.08) 0%, transparent 70%)',
        }}
      />

      {/* Secondary lower-right violet glow */}
      <motion.div
        animate={
          reducedMotion
            ? undefined
            : {
                x: [0, -22, 14, 0],
                y: [0, 20, -14, 0],
                opacity: [0.4, 0.6, 0.4],
              }
        }
        transition={{
          duration: 22,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute right-[-120px] bottom-[10%] h-[420px] w-[420px] rounded-full opacity-45 blur-3xl"
        style={{
          background:
            'radial-gradient(circle, rgba(139, 92, 246, 0.09) 0%, transparent 70%)',
        }}
      />

      {/* Faint architectural coordinate grid */}
      <div className="bg-architectural-grid absolute inset-0" />

      {/* Top horizon hairline */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-indigo-400/25 to-transparent" />

      {/* Subtle floating ambient particles */}
      {!reducedMotion &&
        PARTICLES.map((p) => (
          <motion.span
            key={p.id}
            style={{
              left: p.left,
              top: p.top,
              width: p.size,
              height: p.size,
            }}
            animate={{
              y: [0, -22, 0],
              opacity: [0.12, 0.48, 0.12],
            }}
            transition={{
              duration: p.duration,
              delay: p.delay,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="absolute rounded-full bg-indigo-300/70 shadow-[0_0_8px_rgba(129,140,248,0.6)]"
          />
        ))}
    </div>
  );
}
