import type { GitHubRepo } from '@/types';

const GITHUB_USERNAME = process.env.GITHUB_USERNAME ?? 'octocat';
const GITHUB_TOKEN = process.env.GITHUB_TOKEN;

export async function getGitHubRepos(): Promise<GitHubRepo[]> {
  try {
    const headers: Record<string, string> = {
      Accept: 'application/vnd.github.v3+json',
    };
    if (GITHUB_TOKEN) {
      headers['Authorization'] = `Bearer ${GITHUB_TOKEN}`;
    }

    const res = await fetch(
      `https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=30&type=owner`,
      {
        headers,
        next: { revalidate: 3600 }, // Cache 1 hour
      }
    );

    if (!res.ok) throw new Error(`GitHub API error: ${res.status}`);

    const repos: GitHubRepo[] = await res.json();

    return repos
      .filter((r) => !r.fork && !r.archived)
      .sort((a, b) => b.stargazers_count - a.stargazers_count)
      .slice(0, 9);
  } catch {
    return [];
  }
}

export function getLanguageColor(language: string | null): string {
  const colors: Record<string, string> = {
    TypeScript: '#3178C6',
    JavaScript: '#F7DF1E',
    Python: '#3776AB',
    Java: '#ED8B00',
    Go: '#00ADD8',
    Rust: '#CE422B',
    CSS: '#1572B6',
    HTML: '#E34F26',
    Shell: '#4EAA25',
    Ruby: '#CC342D',
    PHP: '#777BB4',
    Swift: '#FA7343',
    Kotlin: '#7F52FF',
    Dart: '#0175C2',
    Vue: '#4FC08D',
  };
  return language ? (colors[language] ?? '#8B8B8B') : '#8B8B8B';
}
