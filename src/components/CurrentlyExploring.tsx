import { motion } from 'motion/react';
import { Layers, Orbit, Sigma, Terminal } from 'lucide-react';
import type { ExploringIconKey, ExploringTopic } from '../data/profile';
import { SectionHeading } from './SectionHeading';

function ExploringIcon({ icon }: { icon: ExploringIconKey }) {
  const iconClass = 'h-4 w-4 text-indigo-300';
  switch (icon) {
    case 'layers':
      return <Layers aria-hidden="true" className={iconClass} />;
    case 'terminal':
      return <Terminal aria-hidden="true" className={iconClass} />;
    case 'sigma':
      return <Sigma aria-hidden="true" className={iconClass} />;
    case 'orbit':
      return <Orbit aria-hidden="true" className={iconClass} />;
  }
}

interface CurrentlyExploringProps {
  heading: string;
  subtitle: string;
  items: ExploringTopic[];
  reducedMotion: boolean;
}

export function CurrentlyExploring({
  heading,
  subtitle,
  items,
  reducedMotion,
}: CurrentlyExploringProps) {
  return (
    <motion.section
      aria-labelledby="exploring-heading"
      initial={{ opacity: 0, y: reducedMotion ? 0 : 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{
        duration: reducedMotion ? 0.15 : 0.55,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="w-full"
    >
      <SectionHeading
        id="exploring-heading"
        title={heading}
        subtitle={subtitle}
      />

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {items.map((item, index) => (
          <motion.article
            key={item.id}
            initial={{ opacity: 0, y: reducedMotion ? 0 : 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: reducedMotion ? 0.15 : 0.42,
              delay: reducedMotion ? 0 : index * 0.06,
              ease: [0.22, 1, 0.36, 1],
            }}
            whileHover={reducedMotion ? undefined : { y: -2 }}
            className="glass-surface-subtle group flex flex-col justify-between rounded-2xl border border-white/[0.07] p-4 transition-colors duration-300 hover:border-indigo-400/30"
          >
            <div>
              <div className="mb-3 flex items-center justify-between gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-indigo-400/20 bg-indigo-500/[0.09] transition-colors duration-300 group-hover:border-indigo-400/40 group-hover:bg-indigo-500/[0.16]">
                  <ExploringIcon icon={item.icon} />
                </div>
                <span className="font-mono text-[10px] font-medium tracking-wider text-zinc-500 uppercase transition-colors duration-300 group-hover:text-indigo-300/80">
                  {item.domain}
                </span>
              </div>

              <h3 className="font-display mb-1.5 text-sm font-semibold tracking-[-0.01em] text-[#F5F5F5]">
                {item.title}
              </h3>
              <p className="text-xs leading-relaxed text-zinc-400">
                {item.description}
              </p>
            </div>
          </motion.article>
        ))}
      </div>
    </motion.section>
  );
}
