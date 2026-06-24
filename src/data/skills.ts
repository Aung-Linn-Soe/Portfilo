import type { Skill } from '@/types';

export const skills: Skill[] = [
  // Frontend
  { name: 'React', level: 5, category: 'frontend', color: 'bg-cyan-500' },
  { name: 'Next.js', level: 5, category: 'frontend', color: 'bg-slate-700' },
  { name: 'TypeScript', level: 4, category: 'frontend', color: 'bg-blue-600' },
  { name: 'Tailwind CSS', level: 5, category: 'frontend', color: 'bg-teal-500' },
  { name: 'Framer Motion', level: 3, category: 'frontend', color: 'bg-purple-600' },
  { name: 'Vue.js', level: 3, category: 'frontend', color: 'bg-green-500' },

  // Backend
  { name: 'Node.js', level: 4, category: 'backend', color: 'bg-green-600' },
  { name: 'Python', level: 4, category: 'backend', color: 'bg-yellow-500' },
  { name: 'Java', level: 3, category: 'backend', color: 'bg-orange-600' },
  { name: 'REST API', level: 5, category: 'backend', color: 'bg-indigo-500' },
  { name: 'GraphQL', level: 3, category: 'backend', color: 'bg-pink-600' },

  // Database
  { name: 'PostgreSQL', level: 4, category: 'database', color: 'bg-blue-800' },
  { name: 'MySQL', level: 4, category: 'database', color: 'bg-orange-500' },
  { name: 'MongoDB', level: 3, category: 'database', color: 'bg-green-700' },
  { name: 'Redis', level: 3, category: 'database', color: 'bg-red-600' },

  // DevOps / Cloud
  { name: 'Docker', level: 4, category: 'devops', color: 'bg-blue-500' },
  { name: 'AWS', level: 3, category: 'devops', color: 'bg-yellow-600' },
  { name: 'Vercel', level: 5, category: 'devops', color: 'bg-slate-900' },
  { name: 'GitHub Actions', level: 4, category: 'devops', color: 'bg-violet-600' },

  // Tools
  { name: 'Git', level: 5, category: 'tools', color: 'bg-orange-600' },
  { name: 'Figma', level: 3, category: 'tools', color: 'bg-pink-500' },
  { name: 'VS Code', level: 5, category: 'tools', color: 'bg-blue-600' },
  { name: 'Jira', level: 3, category: 'tools', color: 'bg-blue-700' },
];
