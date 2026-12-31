export type ThemeMode = 'dark' | 'light';

export type SectionId =
  | 'home'
  | 'about'
  | 'skills'
  | 'projects'
  | 'experience'
  | 'education'
  | 'certifications'
  | 'achievements'
  | 'contact';

export type ProjectCategory =
  | 'All'
  | 'React'
  | 'JavaScript'
  | 'APIs'
  | 'Local Storage';

export type ProjectPreviewVariant =
  | 'nexora-studio'
  | 'media-search'
  | 'weather'
  | 'taskflow'
  | 'expense-tracker'
  | 'birthday';

export interface ProjectItem {
  id: string;
  title: string;
  shortTitle: string;
  summary: string;
  category: Exclude<ProjectCategory, 'All'>[];
  primaryStack: string;
  technologies: string[];
  githubUrl: string;
  liveUrl: string;
  previewVariant: ProjectPreviewVariant;
  /** Optional path to a real screenshot in /public/images/projects/ */
  image?: string;
  featured?: boolean;
  highlights: string[];
  statusLabel: string;
}

export interface SkillItem {
  name: string;
  detail?: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  code: string;
  description: string;
  skills: SkillItem[];
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  boardOrUniversity: string;
  location: string;
  period: string;
  highlight?: string;
  status: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  provider: string;
  subProvider?: string;
  issuedDate: string;
  credentialCode: string;
  credentialLabel: string;
  /** Optional path to a certificate image in /public/images/certificates/ */
  image?: string;
}

export interface SocialLinkItem {
  id: 'github' | 'linkedin' | 'email';
  label: string;
  href: string;
  handle: string;
}

export interface ProfileData {
  name: string;
  firstName: string;
  lastName: string;
  monogram: string;
  title: string;
  location: string;
  locationShort: string;
  email: string;
  phone: string;
  phoneHref: string;
  githubUrl: string;
  linkedinUrl: string;
  resumeUrl: string;
  /** Drop your headshot into /public/images/profile.jpg and set this path */
  portraitUrl?: string;
  heroIntro: string;
  aboutIntro: string;
  availabilityText: string;
  languages: string[];
  interests: string[];
  formspreeEndpoint: string;
}
