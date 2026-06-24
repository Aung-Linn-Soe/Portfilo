export type Locale = 'ja' | 'en';

export interface Skill {
  name: string;
  level: number; // 1–5
  category: 'frontend' | 'backend' | 'database' | 'devops' | 'tools';
  color: string;
}

export interface GitHubRepo {
  id: number;
  name: string;
  full_name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  topics: string[];
  fork: boolean;
  archived: boolean;
  updated_at: string;
}

export interface ContactFormData {
  name: string;
  email: string;
  message: string;
}
