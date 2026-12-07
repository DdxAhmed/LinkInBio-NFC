import { motion } from 'motion/react';
import { ArrowUp } from 'lucide-react';
import type { SocialLinkItem } from '../data/socialLinks';
import { SocialPlatformIcon } from './SocialLink';

interface FooterProps {
  creditText: string;
  links: SocialLinkItem[];
  reducedMotion: boolean;
}

export function Footer({ creditText, links, reducedMotion }: FooterProps) {
  const currentYear = new Date().getFullYear();

  const handleBackToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: reducedMotion ? 'auto' : 'smooth',
    });
  };

  return (
    <motion.footer
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: reducedMotion ? 0.15 : 0.5 }}
      className="mt-4 w-full border-t border-white/[0.06] pt-8 pb-4"
    >
      <div className="flex flex-col items-center gap-5">
        {/* Minimal Social Icon Row */}
        <ul
          aria-label="Quick social icon links"
          className="flex flex-wrap items-center justify-center gap-1.5"
        >
          {links.map((link) => {
            const isMailto = link.url.startsWith('mailto:');
            return (
              <li key={link.id}>
                <a
                  href={link.url}
                  target={isMailto ? undefined : '_blank'}
                  rel={isMailto ? undefined : 'noopener noreferrer'}
                  aria-label={link.ariaLabel}
                  className="flex h-9 w-9 items-center justify-center rounded-xl border border-transparent text-zinc-500 transition-all duration-200 hover:border-white/[0.08] hover:bg-white/[0.04] hover:text-zinc-200"
                >
                  <SocialPlatformIcon
                    platform={link.id}
                    className="h-4 w-4"
                  />
                </a>
              </li>
            );
          })}
        </ul>

        {/* Subtle Back-to-Top Trigger */}
        <button
          type="button"
          onClick={handleBackToTop}
          className="group inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/[0.07] bg-white/[0.02] px-3.5 py-1.5 text-xs font-medium text-zinc-400 transition-all duration-200 hover:border-indigo-400/30 hover:bg-indigo-500/[0.08] hover:text-zinc-200"
        >
          <span>Back to top</span>
          <ArrowUp
            aria-hidden="true"
            className="h-3.5 w-3.5 text-indigo-400/80 transition-transform duration-200 group-hover:-translate-y-0.5"
          />
        </button>

        {/* Signature & Dynamic Year */}
        <div className="space-y-1 text-center">
          <p className="text-xs font-medium text-zinc-400">{creditText}</p>
          <p className="font-mono text-[11px] text-zinc-600">
            © {currentYear} DdxAhmed. All rights reserved.
          </p>
        </div>
      </div>
    </motion.footer>
  );
}
