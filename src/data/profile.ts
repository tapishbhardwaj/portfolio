import type { ProfileData, SectionId, SocialLinkItem } from '../types/portfolio';

export const PROFILE: ProfileData = {
  name: 'Tapish Bhardwaj',
  firstName: 'Tapish',
  lastName: 'Bhardwaj',
  monogram: 'TB',
  title: 'Frontend Developer',
  location: 'Jaipur, Rajasthan, India',
  locationShort: 'Jaipur, India',
  email: 'tapishbhardwaj1@gmail.com',
  phone: '+91 8529922144',
  phoneHref: 'tel:+918529922144',
  githubUrl: 'https://github.com/tapishbhardwaj',
  linkedinUrl: 'https://www.linkedin.com/in/tapish-bhardwaj-679569408/',
  resumeUrl: `${import.meta.env.BASE_URL}resume.pdf`,
  portraitUrl: `${import.meta.env.BASE_URL}images/profile.jpg`,
  heroIntro:
    "I'm a BCA student and frontend developer passionate about building responsive, user-friendly web applications. I enjoy creating clean interfaces, solving problems, and continuously learning modern web technologies.",
  aboutIntro:
    "I'm a BCA student and frontend developer passionate about building responsive, user-friendly web applications. I enjoy transforming ideas into clean and interactive digital experiences. I continuously explore modern frontend technologies and work on practical projects to improve my development skills.",
  availabilityText:
    'Currently seeking opportunities to gain professional experience, collaborate with teams and contribute to real-world frontend development projects.',
  languages: ['Hindi', 'English'],
  interests: [
    'Web Development',
    'Open Source',
    'Problem Solving',
    'UI Design',
    'Script & Story Writing',
  ],
  formspreeEndpoint: (import.meta.env.VITE_FORMSPREE_ENDPOINT ?? '').trim(),
};

export const SOCIAL_LINKS: SocialLinkItem[] = [
  {
    id: 'github',
    label: 'GitHub',
    href: PROFILE.githubUrl,
    handle: '@tapishbhardwaj',
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    href: PROFILE.linkedinUrl,
    handle: 'Tapish Bhardwaj',
  },
  {
    id: 'email',
    label: 'Email',
    href: `mailto:${PROFILE.email}`,
    handle: PROFILE.email,
  },
];

export interface NavItem {
  id: SectionId;
  label: string;
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'education', label: 'Education' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'contact', label: 'Contact' },
];
