import type { SocialLinkItem } from '../data/socialLinks';
import { SectionHeading } from './SectionHeading';
import { SocialLink } from './SocialLink';

interface SocialLinksProps {
  links: SocialLinkItem[];
  reducedMotion: boolean;
}

export function SocialLinks({ links, reducedMotion }: SocialLinksProps) {
  return (
    <section aria-labelledby="social-links-heading" className="w-full">
      <SectionHeading
        id="social-links-heading"
        title="Connect & Channels"
      />
      <nav aria-label="Social media and contact links">
        <ul className="flex flex-col gap-3">
          {links.map((link, index) => (
            <li key={link.id}>
              <SocialLink
                link={link}
                index={index}
                reducedMotion={reducedMotion}
              />
            </li>
          ))}
        </ul>
      </nav>
    </section>
  );
}
