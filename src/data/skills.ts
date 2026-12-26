import type { SkillCategory } from '../types/portfolio';

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'frontend',
    title: 'Frontend',
    code: '01',
    description: 'Core languages and component frameworks for building clean, accessible user interfaces.',
    skills: [
      { name: 'HTML5', detail: 'Semantic markup' },
      { name: 'CSS3', detail: 'Grid, Flexbox & motion' },
      { name: 'JavaScript (ES6+)', detail: 'Modern async JS' },
      { name: 'React.js', detail: 'Hooks & components' },
      { name: 'TypeScript', detail: 'Static type safety' },
    ],
  },
  {
    id: 'apis-web',
    title: 'APIs & Web',
    code: '02',
    description: 'Browser APIs and data-fetching patterns for dynamic, persistent web apps.',
    skills: [
      { name: 'REST APIs', detail: 'External integrations' },
      { name: 'Fetch API', detail: 'Native HTTP requests' },
      { name: 'Axios', detail: 'Structured API client' },
      { name: 'Local Storage', detail: 'Client persistence' },
      { name: 'Geolocation API', detail: 'Location-aware UI' },
    ],
  },
  {
    id: 'developer-tools',
    title: 'Developer Tools',
    code: '03',
    description: 'Modern version control, editor workflow, and fast frontend bundling.',
    skills: [
      { name: 'Git', detail: 'Version control' },
      { name: 'GitHub', detail: 'Repos & Pages deploy' },
      { name: 'VS Code', detail: 'Daily workspace' },
      { name: 'Vite', detail: 'Fast build tooling' },
    ],
  },
  {
    id: 'state-management',
    title: 'State Management',
    code: '04',
    description: 'Predictable global state architecture for interactive React applications.',
    skills: [
      { name: 'Redux Toolkit', detail: 'Slices, store & typed hooks' },
    ],
  },
  {
    id: 'styling',
    title: 'Styling',
    code: '05',
    description: 'Utility-first styling and custom CSS systems crafted for every screen size.',
    skills: [
      { name: 'Tailwind CSS', detail: 'Utility-first UI' },
      { name: 'Responsive Web Design', detail: 'Mobile-first layouts' },
    ],
  },
];

export const MARQUEE_TECH: string[] = [
  'HTML5',
  'CSS3',
  'JavaScript (ES6+)',
  'React.js',
  'TypeScript',
  'Redux Toolkit',
  'Tailwind CSS',
  'REST APIs',
  'Fetch API',
  'Axios',
  'Local Storage',
  'Geolocation API',
  'Git',
  'GitHub',
  'Vite',
  'VS Code',
];
