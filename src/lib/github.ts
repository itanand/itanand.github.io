import { site } from '@/data/site';

export interface Repo {
  name: string;
  description: string | null;
  url: string;
  stars: number;
  language: string | null;
}

export interface GithubData {
  repoCount: number;
  stars: number;
  followers: number;
  languages: { name: string; repos: number }[];
  repos: Repo[];
  /** True when `repos` are the pinned ones; otherwise they are the most starred. */
  pinned: boolean;
  /** Only available when GITHUB_TOKEN is set. */
  contributions: { total: number; commits: number; weeks: { date: string; count: number }[][] } | null;
}

interface RestRepo {
  name: string;
  description: string | null;
  html_url: string;
  stargazers_count: number;
  language: string | null;
  fork: boolean;
}

interface GraphqlResult {
  data?: {
    user: {
      pinnedItems: {
        nodes: {
          name: string;
          description: string | null;
          url: string;
          stargazerCount: number;
          primaryLanguage: { name: string } | null;
        }[];
      };
      contributionsCollection: {
        totalCommitContributions: number;
        contributionCalendar: {
          totalContributions: number;
          weeks: { contributionDays: { date: string; contributionCount: number }[] }[];
        };
      };
    } | null;
  };
  errors?: { message: string }[];
}

const API = 'https://api.github.com';
const token = process.env.GITHUB_TOKEN || import.meta.env.GITHUB_TOKEN;
const headers: Record<string, string> = {
  Accept: 'application/vnd.github+json',
  'User-Agent': 'portfolio-build',
  ...(token ? { Authorization: `Bearer ${token}` } : {}),
};

async function request<T>(path: string, init: RequestInit = {}): Promise<T> {
  const response = await fetch(`${API}${path}`, { ...init, headers, signal: AbortSignal.timeout(15_000) });
  if (!response.ok) throw new Error(`GitHub ${path} responded ${response.status}`);
  return (await response.json()) as T;
}

async function fetchRepos(): Promise<RestRepo[]> {
  const repos: RestRepo[] = [];
  for (let page = 1; ; page++) {
    const batch = await request<RestRepo[]>(`/users/${site.handle}/repos?type=owner&per_page=100&page=${page}`);
    repos.push(...batch);
    if (batch.length < 100) return repos;
  }
}

async function fetchProfileExtras() {
  const query = `query($login: String!) {
    user(login: $login) {
      pinnedItems(first: 6, types: REPOSITORY) {
        nodes { ... on Repository { name description url stargazerCount primaryLanguage { name } } }
      }
      contributionsCollection {
        totalCommitContributions
        contributionCalendar { totalContributions weeks { contributionDays { date contributionCount } } }
      }
    }
  }`;
  const result = await request<GraphqlResult>('/graphql', {
    method: 'POST',
    body: JSON.stringify({ query, variables: { login: site.handle } }),
  });
  if (!result.data?.user) throw new Error(result.errors?.[0]?.message ?? 'GitHub returned no user');
  return result.data.user;
}

function warn(error: unknown) {
  console.warn(`[github] ${error instanceof Error ? error.message : String(error)}`);
  return null;
}

async function load(): Promise<GithubData | null> {
  const [user, allRepos, extras] = await Promise.all([
    request<{ followers: number }>(`/users/${site.handle}`),
    fetchRepos(),
    token ? fetchProfileExtras().catch(warn) : null,
  ]);

  const own = allRepos.filter((repo) => !repo.fork);
  const counts = new Map<string, number>();
  for (const { language } of own) if (language) counts.set(language, (counts.get(language) ?? 0) + 1);

  const pinned: Repo[] = (extras?.pinnedItems.nodes ?? []).map((repo) => ({
    name: repo.name,
    description: repo.description,
    url: repo.url,
    stars: repo.stargazerCount,
    language: repo.primaryLanguage?.name ?? null,
  }));
  const profileRepos = [site.handle, `${site.handle}.github.io`];
  const mostStarred: Repo[] = own
    .filter((repo) => !profileRepos.includes(repo.name) && repo.description)
    .sort((a, b) => b.stargazers_count - a.stargazers_count)
    .slice(0, 4)
    .map((repo) => ({
      name: repo.name,
      description: repo.description,
      url: repo.html_url,
      stars: repo.stargazers_count,
      language: repo.language,
    }));

  const activity = extras?.contributionsCollection;
  return {
    repoCount: own.length,
    stars: own.reduce((sum, repo) => sum + repo.stargazers_count, 0),
    followers: user.followers,
    languages: [...counts]
      .map(([name, repos]) => ({ name, repos }))
      .sort((a, b) => b.repos - a.repos)
      .slice(0, 6),
    repos: pinned.length > 0 ? pinned : mostStarred,
    pinned: pinned.length > 0,
    contributions: activity
      ? {
          total: activity.contributionCalendar.totalContributions,
          commits: activity.totalCommitContributions,
          weeks: activity.contributionCalendar.weeks.map((week) =>
            week.contributionDays.map((day) => ({ date: day.date, count: day.contributionCount })),
          ),
        }
      : null,
  };
}

/** Fetched once per build. Resolves to null if GitHub is unreachable, so a build never fails on it. */
export const githubData: Promise<GithubData | null> = load().catch(warn);
