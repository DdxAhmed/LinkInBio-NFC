export type SocialPlatformId =
  | 'instagram'
  | 'github'
  | 'linkedin'
  | 'youtube'
  | 'tiktok'
  | 'facebook'
  | 'telegram'
  | 'email';

export interface SocialLinkItem {
  id: SocialPlatformId;
  name: string;
  description: string;
  url: string;
  /**
   * Subtle brand-harmonized accent color used for delicate hover lighting.
   */
  accentHex: string;
  ariaLabel: string;
}

/**
 * Centralized Social Links configuration for DdxAhmed.
 * Update URLs and descriptions here without modifying any React components.
 */
export const SOCIAL_LINKS: SocialLinkItem[] = [
  {
    id: 'youtube',
    name: 'YouTube',
    description: 'Programming deep dives, tech concepts & tutorials',
    url: 'https://youtube.com/@ddxahmed?si=_ZfTwBgYa4rjd7mx',
    accentHex: '#8B5CF6',
    ariaLabel: 'Watch DdxAhmed on YouTube',
  },
  {
    id: 'instagram',
    name: 'Instagram',
    description: 'Tech reels, visual insights & behind-the-scenes work',
    url: 'https://www.instagram.com/ddxahmed.dev?igsh=Y3BiaW43aXd1cDR2',
    accentHex: '#A855F7',
    ariaLabel: 'Follow DdxAhmed on Instagram',
  },
  {
    id: 'tiktok',
    name: 'TikTok',
    description: 'Short-form coding tips, tech breakdowns & builds',
    url: 'https://www.tiktok.com/@ddxahmed.dev?_r=1&_t=ZS-98IUsT8BImH',
    accentHex: '#818CF8',
    ariaLabel: 'Follow DdxAhmed on TikTok',
  },
  {
    id: 'linkedin',
    name: 'LinkedIn',
    description: 'Professional network, milestones & engineering posts',
    url: 'https://www.linkedin.com/in/ahmed-salmona/',
    accentHex: '#60A5FA',
    ariaLabel: 'Connect with Ahmed Salmona (DdxAhmed) on LinkedIn',
  },
  {
    id: 'facebook',
    name: 'Facebook',
    description: 'Tech articles, community updates & shared projects',
    url: 'https://www.facebook.com/share/19KjrpmZSB/',
    accentHex: '#6366F1',
    ariaLabel: 'Follow DdxAhmed on Facebook',
  },
  {
    id: 'email',
    name: 'Email',
    description: 'ddxahmedacc21@gmail.com · Direct inquiries',
    url: 'mailto:ddxahmedacc21@gmail.com',
    accentHex: '#A78BFA',
    ariaLabel: 'Send an email to DdxAhmed at ddxahmedacc21@gmail.com',
  },
  // Ready-to-enable optional platforms when needed:
  // {
  //   id: 'github',
  //   name: 'GitHub',
  //   description: 'Open-source repositories, projects & experiments',
  //   url: 'https://github.com/your-username',
  //   accentHex: '#818CF8',
  //   ariaLabel: 'Explore DdxAhmed projects on GitHub',
  // },
  // {
  //   id: 'telegram',
  //   name: 'Telegram',
  //   description: 'Direct channel for quick notes, links & discoveries',
  //   url: 'https://t.me/your-channel',
  //   accentHex: '#38BDF8',
  //   ariaLabel: 'Join DdxAhmed on Telegram',
  // },
];
