export interface SocialLink {
  id: string;
  name: string;
  handle: string;
  url: string;
  description: string;
}

/**
 * CENTRALIZED EDITABLE SOCIAL LINKS
 * Replace placeholder URLs with your verified profile links.
 */
export const SOCIAL_LINKS: SocialLink[] = [
  {
    id: 'linkedin',
    name: 'LinkedIn',
    handle: '/in/beyond-the-screen',
    url: 'https://www.linkedin.com',
    description: 'Professional network & studio inquiries',
  },
  {
    id: 'artstation',
    name: 'ArtStation',
    handle: 'artstation.com/beyondthescreen',
    url: 'https://www.artstation.com',
    description: 'Environment studies & level breakdowns',
  },
  {
    id: 'behance',
    name: 'Behance',
    handle: 'behance.net/beyondthescreen',
    url: 'https://www.behance.net',
    description: 'UI/HUD systems & visual case studies',
  },
  {
    id: 'github',
    name: 'GitHub',
    handle: 'github.com/beyondthescreen',
    url: 'https://github.com',
    description: 'Gameplay prototypes & custom tools',
  },
  {
    id: 'instagram',
    name: 'Instagram',
    handle: '@beyondthescreen.dev',
    url: 'https://www.instagram.com',
    description: 'WIP greyboxes & daily world sketches',
  },
];
