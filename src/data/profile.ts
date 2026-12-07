import avatarSvg from '../assets/images/ddxahmed-avatar.svg';

export type ExploringIconKey = 'layers' | 'terminal' | 'sigma' | 'orbit';

export interface ExploringTopic {
  id: string;
  title: string;
  domain: string;
  description: string;
  icon: ExploringIconKey;
}

export interface ProfileConfig {
  name: string;
  username: string;
  avatar: string;
  avatarAlt: string;
  isOnline: boolean;
  statusBadge?: string;
  introduction: string;
  disciplines: string[];
  about: {
    heading: string;
    description: string;
    tags: string[];
  };
  currentlyExploring: {
    heading: string;
    subtitle: string;
    items: ExploringTopic[];
  };
  footer: {
    creditText: string;
  };
}

/**
 * Centralized profile, bio, about, and learning configuration for DdxAhmed.
 * Edit values here to customize content across the entire website without touching components.
 */
export const PROFILE_DATA: ProfileConfig = {
  name: 'DdxAhmed',
  username: '@ddxahmed.dev',
  avatar: avatarSvg,
  avatarAlt: 'DdxAhmed profile portrait',
  isOnline: true,
  introduction: 'Exploring Technology, Building Ideas & Sharing Knowledge.',
  disciplines: ['Programming', 'Technology', 'Mathematics', 'Physics'],
  about: {
    heading: 'A Little About Me',
    description: 'Curious mind. Lifelong learner. Building my way through technology.',
    tags: [
      'Software Development',
      'Frontend',
      'Backend',
      'DevOps',
      'Mathematics',
      'Physics',
    ],
  },
  currentlyExploring: {
    heading: 'Currently Exploring',
    subtitle: 'Active areas of study, experimentation & system building',
    items: [
      {
        id: 'fullstack-architecture',
        title: 'Modern Full-Stack Systems',
        domain: 'Engineering',
        description: 'Type-safe React architectures, scalable APIs, and resilient backend patterns.',
        icon: 'layers',
      },
      {
        id: 'cloud-devops',
        title: 'DevOps & Cloud Infrastructure',
        domain: 'Automation',
        description: 'Containerization, CI/CD pipelines, Linux internals, and reproducible deployments.',
        icon: 'terminal',
      },
      {
        id: 'applied-math',
        title: 'Mathematical Foundations',
        domain: 'Mathematics',
        description: 'Linear algebra, calculus, discrete structures, and algorithmic problem-solving.',
        icon: 'sigma',
      },
      {
        id: 'computational-physics',
        title: 'Physics & First Principles',
        domain: 'Physics',
        description: 'Classical mechanics, electromagnetism, and modeling physical systems in code.',
        icon: 'orbit',
      },
    ],
  },
  footer: {
    creditText: 'Designed with curiosity by DdxAhmed.',
  },
};
