import type { CertificationItem } from '../types/portfolio';

// All dates and credential codes below are taken directly from the verified
// certificate PDFs provided by Tapish Bhardwaj. No verification URLs or images
// have been fabricated.
export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'simplilearn-ai',
    title: 'Introduction to Artificial Intelligence',
    provider: 'Simplilearn',
    subProvider: 'SkillUp',
    issuedDate: '7 May 2026',
    credentialCode: '10201820',
    credentialLabel: 'Certificate Code',
  },
  {
    id: 'simplilearn-genai-studio',
    title: 'Introduction to Generative AI Studio',
    provider: 'Simplilearn',
    subProvider: 'SkillUp · Powered by Google Cloud',
    issuedDate: '9 May 2026',
    credentialCode: '10207626',
    credentialLabel: 'Certificate Code',
  },
  {
    id: 'simplilearn-frontend',
    title: 'Introduction to Front-End Development',
    provider: 'Simplilearn',
    subProvider: 'SkillUp',
    issuedDate: '11 May 2026',
    credentialCode: '10215056',
    credentialLabel: 'Certificate Code',
  },
  {
    id: 'cisco-data-science',
    title: 'Introduction to Data Science',
    provider: 'Cisco',
    subProvider: 'Networking Academy · Offered by CII',
    issuedDate: '19 Dec 2026',
    credentialCode: '23fd621f-6870-4772-a172-4f1ac20371fc',
    credentialLabel: 'Cert ID',
  },
];
