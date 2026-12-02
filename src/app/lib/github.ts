export const GITHUB_USERNAME = 'DreiFinity';

const CACHE_TTL_MS = 30 * 60 * 1000; // 30 minutes

export interface ContributionDay {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
}

export interface GithubCommitItem {
  sha: string;
  shortSha: string;
  message: string;
  date: string;
  author: string;
  repoName: string;
  repoFullName: string;
  url: string;
}

export interface GithubOverviewData {
  username: string;
  profileUrl: string;
  publicRepos: number;
  followers: number;
  totalStars: number;
  totalContributions: number;
  activeDays: number;
  longestStreak: number;
  contributions: ContributionDay[];
  topLanguages: { name: string; count: number }[];
  recentCommits: GithubCommitItem[];
  fetchedAt: number;
}

export interface RepoLanguageSlice {
  name: string;
  bytes: number;
  percent: number;
  color: string;
}

export interface RepoActivityResult {
  status: 'public' | 'private' | 'rate-limited' | 'error';
  fullName: string;
  htmlUrl: string;
  stars?: number;
  forks?: number;
  openIssues?: number;
  defaultBranch?: string;
  pushedAt?: string;
  languages?: RepoLanguageSlice[];
  commits?: GithubCommitItem[];
}

const LANGUAGE_COLORS: Record<string, string> = {
  TypeScript: '#3178c6',
  JavaScript: '#f1e05a',
  Python: '#3572A5',
  PHP: '#4F5D95',
  Blade: '#f7523f',
  HTML: '#e34c26',
  CSS: '#663399',
  Vue: '#41b883',
  Shell: '#89e051',
  Dockerfile: '#384d54',
};

export function getLanguageColor(language: string): string {
  return LANGUAGE_COLORS[language] ?? '#a855f7';
}

export function parseGithubRepo(url?: string): { owner: string; repo: string } | null {
  if (!url) return null;
  const match = url.match(/github\.com\/([^/]+)\/([^/?#]+?)(?:\.git)?(?:[/?#]|$)/i);
  if (!match) return null;
  return { owner: match[1], repo: match[2] };
}

export function formatRelativeTime(isoDate?: string): string {
  if (!isoDate) return 'Recently';
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) return 'Recently';

  const diffMs = Date.now() - date.getTime();
  if (diffMs < 0) {
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  }

  const minutes = Math.floor(diffMs / 60_000);
  if (minutes < 1) return 'Just now';
  if (minutes < 60) return `${minutes}m ago`;

  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;

  const days = Math.floor(hours / 24);
  if (days < 30) return `${days}d ago`;

  const months = Math.floor(days / 30);
  if (months < 12) return `${months}mo ago`;

  return date.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
}

function readCache<T>(key: string): T | null {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as { expiresAt: number; data: T };
    if (Date.now() > parsed.expiresAt) {
      localStorage.removeItem(key);
      return null;
    }
    return parsed.data;
  } catch {
    return null;
  }
}

function writeCache<T>(key: string, data: T): void {
  try {
    localStorage.setItem(
      key,
      JSON.stringify({
        expiresAt: Date.now() + CACHE_TTL_MS,
        data,
      })
    );
  } catch {
    // Ignore storage quota or private-mode errors
  }
}

function computeStreaks(contributions: ContributionDay[]): {
  activeDays: number;
  longestStreak: number;
} {
  let activeDays = 0;
  let longestStreak = 0;
  let currentStreak = 0;

  for (const day of contributions) {
    if (day.count > 0) {
      activeDays += 1;
      currentStreak += 1;
      if (currentStreak > longestStreak) {
        longestStreak = currentStreak;
      }
    } else {
      currentStreak = 0;
    }
  }

  return { activeDays, longestStreak };
}

export async function fetchGithubOverview(
  username: string = GITHUB_USERNAME,
  forceRefresh = false
): Promise<GithubOverviewData> {
  const cacheKey = `gh_overview_v2_${username}`;
  if (!forceRefresh) {
    const cached = readCache<GithubOverviewData>(cacheKey);
    if (cached) return cached;
  }

  const fetchContributions = async () => {
    try {
      const liveRes = await fetch(
        `/api/github-contributions?username=${encodeURIComponent(username)}`
      );
      if (liveRes.ok) {
        const json = await liveRes.json();
        if (Array.isArray(json.contributions) && json.contributions.length > 0) {
          return json;
        }
      }
    } catch {
      // Fall back to public mirror API below
    }

    const fallbackRes = await fetch(
      `https://github-contributions-api.jogruber.de/v4/${username}?y=last`
    );
    if (fallbackRes.ok) {
      return fallbackRes.json();
    }
    return null;
  };

  const [userRes, contribData, reposRes] = await Promise.allSettled([
    fetch(`https://api.github.com/users/${username}`),
    fetchContributions(),
    fetch(`https://api.github.com/users/${username}/repos?sort=pushed&per_page=12`),
  ]);

  let publicRepos = 0;
  let followers = 0;
  let profileUrl = `https://github.com/${username}`;

  if (userRes.status === 'fulfilled' && userRes.value.ok) {
    const userJson = await userRes.value.json();
    publicRepos = userJson.public_repos ?? 0;
    followers = userJson.followers ?? 0;
    profileUrl = userJson.html_url ?? profileUrl;
  }

  let contributions: ContributionDay[] = [];
  let totalContributions = 0;

  if (contribData.status === 'fulfilled' && contribData.value) {
    const contribJson = contribData.value;
    contributions = Array.isArray(contribJson.contributions) ? contribJson.contributions : [];
    totalContributions =
      contribJson.total?.lastYear ??
      contributions.reduce((sum, day) => sum + (day.count || 0), 0);
  }

  let totalStars = 0;
  const languageCounts = new Map<string, number>();
  let recentCommits: GithubCommitItem[] = [];

  if (reposRes.status === 'fulfilled' && reposRes.value.ok) {
    const reposJson = (await reposRes.value.json()) as Array<{
      name: string;
      full_name: string;
      language: string | null;
      stargazers_count: number;
      fork: boolean;
      size: number;
      pushed_at: string;
    }>;

    const ownRepos = reposJson.filter((r) => !r.fork);
    for (const repo of ownRepos) {
      totalStars += repo.stargazers_count || 0;
      if (repo.language) {
        languageCounts.set(repo.language, (languageCounts.get(repo.language) ?? 0) + 1);
      }
    }

    const commitTargets = ownRepos.filter((r) => r.size > 0).slice(0, 5);
    const commitResponses = await Promise.allSettled(
      commitTargets.map(async (repo) => {
        const res = await fetch(
          `https://api.github.com/repos/${repo.full_name}/commits?per_page=3`
        );
        if (!res.ok) return [] as GithubCommitItem[];
        const items = (await res.json()) as Array<{
          sha: string;
          html_url: string;
          commit: {
            message: string;
            author?: { name?: string; date?: string };
          };
        }>;

        return items
          .map((item) => {
            const firstLine = (item.commit?.message ?? '').split('\n')[0].trim();
            return {
              sha: item.sha,
              shortSha: item.sha.slice(0, 7),
              message: firstLine,
              date: item.commit?.author?.date ?? repo.pushed_at,
              author: item.commit?.author?.name ?? username,
              repoName: repo.name,
              repoFullName: repo.full_name,
              url: item.html_url,
            };
          })
          .filter((c) => c.message && !/^Merge (pull request|branch|remote-tracking)/i.test(c.message));
      })
    );

    const allCommits: GithubCommitItem[] = [];
    for (const result of commitResponses) {
      if (result.status === 'fulfilled') {
        allCommits.push(...result.value);
      }
    }

    allCommits.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
    recentCommits = allCommits.slice(0, 6);
  }

  const topLanguages = Array.from(languageCounts.entries())
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 5);

  const { activeDays, longestStreak } = computeStreaks(contributions);

  const data: GithubOverviewData = {
    username,
    profileUrl,
    publicRepos,
    followers,
    totalStars,
    totalContributions,
    activeDays,
    longestStreak,
    contributions,
    topLanguages,
    recentCommits,
    fetchedAt: Date.now(),
  };

  if (publicRepos > 0 || contributions.length > 0 || recentCommits.length > 0) {
    writeCache(cacheKey, data);
  }

  return data;
}

export async function fetchRepoActivity(
  owner: string,
  repo: string
): Promise<RepoActivityResult> {
  const fullName = `${owner}/${repo}`;
  const htmlUrl = `https://github.com/${fullName}`;
  const cacheKey = `gh_repo_v1_${fullName}`;

  const cached = readCache<RepoActivityResult>(cacheKey);
  if (cached) return cached;

  try {
    const repoRes = await fetch(`https://api.github.com/repos/${fullName}`);

    if (repoRes.status === 404) {
      const result: RepoActivityResult = { status: 'private', fullName, htmlUrl };
      writeCache(cacheKey, result);
      return result;
    }

    if (repoRes.status === 403) {
      const remaining = repoRes.headers.get('X-RateLimit-Remaining');
      return {
        status: remaining === '0' ? 'rate-limited' : 'private',
        fullName,
        htmlUrl,
      };
    }

    if (!repoRes.ok) {
      return { status: 'error', fullName, htmlUrl };
    }

    const repoJson = await repoRes.json();

    const [langsRes, commitsRes] = await Promise.allSettled([
      fetch(`https://api.github.com/repos/${fullName}/languages`),
      fetch(`https://api.github.com/repos/${fullName}/commits?per_page=6`),
    ]);

    let languages: RepoLanguageSlice[] = [];
    if (langsRes.status === 'fulfilled' && langsRes.value.ok) {
      const langObj = (await langsRes.value.json()) as Record<string, number>;
      const totalBytes = Object.values(langObj).reduce((acc, v) => acc + v, 0);
      if (totalBytes > 0) {
        languages = Object.entries(langObj)
          .map(([name, bytes]) => ({
            name,
            bytes,
            percent: Math.round((bytes / totalBytes) * 1000) / 10,
            color: getLanguageColor(name),
          }))
          .sort((a, b) => b.bytes - a.bytes)
          .slice(0, 5);
      }
    }

    let commits: GithubCommitItem[] = [];
    if (commitsRes.status === 'fulfilled' && commitsRes.value.ok) {
      const commitsJson = (await commitsRes.value.json()) as Array<{
        sha: string;
        html_url: string;
        commit: {
          message: string;
          author?: { name?: string; date?: string };
        };
      }>;

      commits = commitsJson
        .map((item) => ({
          sha: item.sha,
          shortSha: item.sha.slice(0, 7),
          message: (item.commit?.message ?? '').split('\n')[0].trim(),
          date: item.commit?.author?.date ?? repoJson.pushed_at,
          author: item.commit?.author?.name ?? owner,
          repoName: repo,
          repoFullName: fullName,
          url: item.html_url,
        }))
        .filter((c) => c.message)
        .slice(0, 5);
    }

    const result: RepoActivityResult = {
      status: 'public',
      fullName,
      htmlUrl: repoJson.html_url ?? htmlUrl,
      stars: repoJson.stargazers_count ?? 0,
      forks: repoJson.forks_count ?? 0,
      openIssues: repoJson.open_issues_count ?? 0,
      defaultBranch: repoJson.default_branch ?? 'main',
      pushedAt: repoJson.pushed_at,
      languages,
      commits,
    };

    writeCache(cacheKey, result);
    return result;
  } catch {
    return { status: 'error', fullName, htmlUrl };
  }
}
