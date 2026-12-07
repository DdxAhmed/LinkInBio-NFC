import type { MouseEvent } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Mail } from 'lucide-react';
import {
  FaFacebookF,
  FaGithub,
  FaInstagram,
  FaLinkedinIn,
  FaTelegram,
  FaTiktok,
  FaYoutube,
} from 'react-icons/fa6';
import type { SocialLinkItem, SocialPlatformId } from '../data/socialLinks';

interface SocialPlatformIconProps {
  platform: SocialPlatformId;
  className?: string;
}

export function SocialPlatformIcon({
  platform,
  className = 'h-[19px] w-[19px]',
}: SocialPlatformIconProps) {
  switch (platform) {
    case 'instagram':
      return <FaInstagram aria-hidden="true" className={className} />;
    case 'github':
      return <FaGithub aria-hidden="true" className={className} />;
    case 'linkedin':
      return <FaLinkedinIn aria-hidden="true" className={className} />;
    case 'youtube':
      return <FaYoutube aria-hidden="true" className={className} />;
    case 'tiktok':
      return <FaTiktok aria-hidden="true" className={className} />;
    case 'facebook':
      return <FaFacebookF aria-hidden="true" className={className} />;
    case 'telegram':
      return <FaTelegram aria-hidden="true" className={className} />;
    case 'email':
      return <Mail aria-hidden="true" className={className} strokeWidth={1.9} />;
  }
}

interface SocialLinkProps {
  link: SocialLinkItem;
  index: number;
  reducedMotion: boolean;
}

export function SocialLink({ link, index, reducedMotion }: SocialLinkProps) {
  const isMailto = link.url.startsWith('mailto:');

  const handleMouseMove = (event: MouseEvent<HTMLAnchorElement>) => {
    if (reducedMotion) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    event.currentTarget.style.setProperty('--spotlight-x', `${x}px`);
    event.currentTarget.style.setProperty('--spotlight-y', `${y}px`);
  };

  return (
    <motion.a
      href={link.url}
      target={isMailto ? undefined : '_blank'}
      rel={isMailto ? undefined : 'noopener noreferrer'}
      aria-label={link.ariaLabel}
      onMouseMove={handleMouseMove}
      initial={{ opacity: 0, y: reducedMotion ? 0 : 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: reducedMotion ? 0.15 : 0.48,
        delay: reducedMotion ? 0 : 0.18 + index * 0.055,
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={reducedMotion ? undefined : { y: -2 }}
      whileTap={reducedMotion ? undefined : { scale: 0.99 }}
      style={
        {
          '--spotlight-x': '50%',
          '--spotlight-y': '50%',
          '--accent-color': link.accentHex,
        } as React.CSSProperties
      }
      className="glass-surface group relative flex w-full items-center justify-between gap-3.5 overflow-hidden rounded-2xl border border-white/[0.07] px-4 py-3.5 transition-[border-color,box-shadow] duration-300 hover:border-indigo-400/35 hover:shadow-[0_14px_34px_-10px_rgba(99,102,241,0.22)] focus-visible:border-indigo-400/50 sm:px-4.5 sm:py-4"
    >
      {/* Pointer-following subtle ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100"
        style={{
          background:
            'radial-gradient(280px circle at var(--spotlight-x) var(--spotlight-y), rgba(129, 140, 248, 0.13), rgba(139, 92, 246, 0.04) 45%, transparent 80%)',
        }}
      />

      {/* Top edge accent shimmer */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-indigo-400/50 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100"
      />

      {/* Left: Sculpted Icon Well + Text */}
      <div className="relative z-10 flex min-w-0 items-center gap-3.5 sm:gap-4">
        <div className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/[0.08] bg-white/[0.03] text-zinc-200 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06)] transition-all duration-300 group-hover:border-indigo-400/35 group-hover:bg-indigo-500/[0.11] group-hover:text-white group-hover:shadow-[0_0_20px_-4px_rgba(129,140,248,0.45)]">
          <SocialPlatformIcon platform={link.id} />
        </div>

        <div className="min-w-0 text-left">
          <div className="font-display text-[15px] font-semibold tracking-[-0.01em] text-[#F5F5F5] transition-colors duration-200 group-hover:text-white">
            {link.name}
          </div>
          <p className="line-clamp-2 text-xs leading-relaxed text-zinc-400 transition-colors duration-200 group-hover:text-zinc-300 sm:text-[13px]">
            {link.description}
          </p>
        </div>
      </div>

      {/* Right: Animated External-Link Arrow */}
      <div
        aria-hidden="true"
        className="relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-transparent text-zinc-500 transition-all duration-300 group-hover:border-white/[0.08] group-hover:bg-white/[0.04] group-hover:text-indigo-300 group-focus-visible:text-indigo-300"
      >
        <ArrowUpRight className="h-4 w-4 transition-transform duration-300 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-focus-visible:translate-x-0.5 group-focus-visible:-translate-y-0.5" />
      </div>
    </motion.a>
  );
}
