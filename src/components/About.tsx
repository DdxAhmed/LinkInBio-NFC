import { motion } from 'motion/react';
import { SectionHeading } from './SectionHeading';

interface AboutProps {
  heading: string;
  description: string;
  tags: string[];
  reducedMotion: boolean;
}

export function About({ heading, description, tags, reducedMotion }: AboutProps) {
  return (
    <motion.section
      aria-labelledby="about-heading"
      initial={{ opacity: 0, y: reducedMotion ? 0 : 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{
        duration: reducedMotion ? 0.15 : 0.55,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="w-full"
    >
      <SectionHeading id="about-heading" title={heading} />

      <div className="glass-surface-subtle relative overflow-hidden rounded-2xl border border-white/[0.07] p-5 sm:p-6">
        {/* Subtle corner ambient glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-16 -right-16 h-36 w-36 rounded-full bg-indigo-500/10 blur-2xl"
        />

        <p className="relative z-10 mb-4 text-sm leading-relaxed text-zinc-200 sm:text-[15px]">
          {description}
        </p>

        <ul
          aria-label="Core disciplines and focus areas"
          className="relative z-10 flex flex-wrap gap-2"
        >
          {tags.map((tag, index) => (
            <motion.li
              key={tag}
              initial={{ opacity: 0, scale: reducedMotion ? 1 : 0.94 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{
                duration: reducedMotion ? 0.1 : 0.35,
                delay: reducedMotion ? 0 : index * 0.045,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={reducedMotion ? undefined : { y: -1.5 }}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.08] bg-white/[0.03] px-3 py-1.5 text-xs font-medium text-zinc-300 transition-colors duration-200 hover:border-indigo-400/35 hover:bg-indigo-500/[0.09] hover:text-white"
            >
              <span
                aria-hidden="true"
                className="h-1 w-1 rounded-full bg-indigo-400/80"
              />
              {tag}
            </motion.li>
          ))}
        </ul>
      </div>
    </motion.section>
  );
}
