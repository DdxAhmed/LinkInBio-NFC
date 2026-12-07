import { Fragment } from 'react';
import { motion } from 'motion/react';
import { Sparkles } from 'lucide-react';
import type { ProfileConfig } from '../data/profile';

interface ProfileProps {
  profile: ProfileConfig;
  reducedMotion: boolean;
}

export function Profile({ profile, reducedMotion }: ProfileProps) {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: reducedMotion ? 0 : 0.08,
        delayChildren: reducedMotion ? 0 : 0.05,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: reducedMotion ? 0 : 14 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: reducedMotion ? 0.15 : 0.55,
        ease: [0.22, 1, 0.36, 1] as const,
      },
    },
  };

  return (
    <motion.header
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="flex flex-col items-center text-center"
    >
      {/* Optional Top Status Badge */}
      {profile.statusBadge && (
        <motion.div variants={itemVariants} className="mb-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.03] px-3.5 py-1.5 text-xs font-medium text-zinc-300 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06)] backdrop-blur-md">
            <Sparkles
              aria-hidden="true"
              className="h-3.5 w-3.5 text-indigo-400"
            />
            <span className="tracking-wide">{profile.statusBadge}</span>
          </div>
        </motion.div>
      )}

      {/* Circular Framed Avatar + Live Online Indicator */}
      <motion.div variants={itemVariants} className="relative mb-5">
        {/* Soft ambient backlight */}
        <div
          aria-hidden="true"
          className="absolute -inset-3 rounded-full bg-gradient-to-tr from-indigo-500/20 via-violet-500/15 to-blue-500/20 blur-xl"
        />

        {/* Dual precision circular frame */}
        <div className="relative rounded-full bg-gradient-to-b from-indigo-400/45 via-white/10 to-violet-500/35 p-[1.5px] shadow-[0_12px_36px_-8px_rgba(0,0,0,0.85)]">
          <div className="rounded-full bg-[#080808] p-1">
            <img
              src={profile.avatar}
              alt={profile.avatarAlt}
              width={108}
              height={108}
              fetchPriority="high"
              decoding="async"
              className="h-[104px] w-[104px] rounded-full object-cover sm:h-[112px] sm:w-[112px]"
            />
          </div>
        </div>

        {/* Animated Online Indicator */}
        {profile.isOnline && (
          <div
            title="Online & active"
            className="absolute right-1.5 bottom-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-[#080808] ring-2 ring-[#080808]"
          >
            {!reducedMotion && (
              <span
                aria-hidden="true"
                className="absolute inline-flex h-3.5 w-3.5 animate-ping rounded-full bg-emerald-400/60"
              />
            )}
            <span
              aria-hidden="true"
              className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.85)]"
            />
            <span className="sr-only">Currently online</span>
          </div>
        )}
      </motion.div>

      {/* Name & Username */}
      <motion.div variants={itemVariants} className="mb-3.5 space-y-1">
        <h1 className="font-display bg-gradient-to-b from-white via-[#F5F5F5] to-zinc-400 bg-clip-text text-3xl font-bold tracking-[-0.03em] text-transparent sm:text-[2.2rem]">
          {profile.name}
        </h1>

        <p className="font-mono text-[13px] font-medium tracking-tight text-indigo-300/90">
          {profile.username}
        </p>
      </motion.div>

      {/* Short Introduction */}
      <motion.p
        variants={itemVariants}
        className="mb-3.5 max-w-[440px] text-balance text-[15px] leading-relaxed font-normal text-zinc-200 sm:text-base"
      >
        {profile.introduction}
      </motion.p>

      {/* Disciplines Description */}
      <motion.p
        variants={itemVariants}
        className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-xs font-medium tracking-wide text-zinc-400 sm:text-[13px]"
      >
        {profile.disciplines.map((discipline, index) => (
          <Fragment key={discipline}>
            <span>{discipline}</span>
            {index < profile.disciplines.length - 1 && (
              <span aria-hidden="true" className="text-indigo-400/75">
                ·
              </span>
            )}
          </Fragment>
        ))}
      </motion.p>
    </motion.header>
  );
}
