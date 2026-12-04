import {
  CURATED_PROJECTS,
  FOUNDERS,
  GITHUB_TRACKED_ORGS,
  GITHUB_TRACKED_USERS,
  OWNER_BASELINE_TOTALS,
  SECONDARY_REPO_FALLBACKS,
  type CuratedProject,
  type EnrichedProject,
  type FounderConfig,
  type ReleaseSnapshot,
} from "../data/studio.ts";

export interface LiveRepoStats {
  fullName: string;
  stars: number;
  forks: number;
  language: string | null;
  pushedAt: string;
  latestRelease?: ReleaseSnapshot;
}

export interface LiveFounderProfile extends FounderConfig {
  followers: number;
  publicRepos: number;
  totalStars: number;
  avatarUrl: string;
  location: string;
  bio: string;
  hireable: boolean;
  isLiveMetric: boolean;
}

export interface RecentShipEntry {
  repo: string;
  title: string;
  tag: string;
  name: string;
  url: string;
  publishedAt: string;
}

export interface StudioAggregateStats {
  totalStars: number;
  totalRepos: number;
  totalFollowers: number;
  ecosystemsCount: number;
  syncedAt: string;
  source: "live" | "partial" | "fallback";
}

export interface StudioLiveData {
  projects: EnrichedProject[];
  founders: LiveFounderProfile[];
  recentReleases: RecentShipEntry[];
  aggregate: StudioAggregateStats;
}

export interface GetStudioLiveDataOptions {
  token?: string;
  fetchImpl?: typeof fetch;
}

interface GitHubRestUser {
  login?: string;
  followers?: number;
  public_repos?: number;
  avatar_url?: string;
  location?: string | null;
  bio?: string | null;
  hireable?: boolean | null;
}

interface GitHubRestRepo {
  full_name?: string;
  fork?: boolean;
  stargazers_count?: number;
  forks_count?: number;
  language?: string | null;
  pushed_at?: string;
}

interface GraphQLRepoNode {
  nameWithOwner?: string;
  isFork?: boolean;
  stargazerCount?: number;
  forkCount?: number;
  pushedAt?: string;
  primaryLanguage?: { name?: string } | null;
  latestRelease?: {
    tagName?: string;
    name?: string | null;
    url?: string;
    publishedAt?: string | null;
  } | null;
}

interface GraphQLUserNode {
  login?: string;
  followers?: { totalCount?: number };
  avatarUrl?: string;
  location?: string | null;
  bio?: string | null;
  isHireable?: boolean;
  repositories?: {
    totalCount?: number;
    nodes?: GraphQLRepoNode[];
  };
}

interface GraphQLOrgNode {
  login?: string;
  repositories?: {
    totalCount?: number;
    nodes?: GraphQLRepoNode[];
  };
}

const GITHUB_API_BASE = "https://api.github.com";
const REQUEST_TIMEOUT_MS = 4500;

type NextFetchInit = RequestInit & {
  next?: {
    revalidate?: number | false;
    tags?: string[];
  };
};

function pickNewerIso(a: string, b: string): string {
  return Date.parse(b) > Date.parse(a) ? b : a;
}

function pickNewerRelease(
  a?: ReleaseSnapshot,
  b?: ReleaseSnapshot
): ReleaseSnapshot | undefined {
  if (!a) return b;
  if (!b) return a;
  return Date.parse(b.publishedAt) > Date.parse(a.publishedAt) ? b : a;
}

export function mergeProjectsWithLiveStats(
  projects: CuratedProject[],
  liveRepos: Map<string, LiveRepoStats>
): EnrichedProject[] {
  return projects.map((project) => {
    const primaryKey = project.repo.toLowerCase();
    const primary = liveRepos.get(primaryKey);

    const secondaryKeys = project.secondaryRepos ?? [];
    let hasLiveSecondary = false;
    const secondaryEntries = secondaryKeys
      .map((repo) => {
        const key = repo.toLowerCase();
        const live = liveRepos.get(key);
        if (live) {
          hasLiveSecondary = true;
          return live;
        }
        const secFallback = SECONDARY_REPO_FALLBACKS[key];
        if (!secFallback) return null;
        return {
          fullName: repo,
          stars: secFallback.stars,
          forks: secFallback.forks,
          language: secFallback.language,
          pushedAt: secFallback.pushedAt,
          latestRelease: secFallback.latestRelease,
        } satisfies LiveRepoStats;
      })
      .filter((entry): entry is LiveRepoStats => Boolean(entry));

    const baseStars = primary ? primary.stars : project.fallback.stars;
    const baseForks = primary ? primary.forks : project.fallback.forks;
    const extraStars = secondaryEntries.reduce((sum, item) => sum + item.stars, 0);
    const extraForks = secondaryEntries.reduce((sum, item) => sum + item.forks, 0);

    let pushedAt = primary ? primary.pushedAt : project.fallback.pushedAt;
    let latestRelease = primary?.latestRelease ?? project.fallback.latestRelease;

    for (const sec of secondaryEntries) {
      pushedAt = pickNewerIso(pushedAt, sec.pushedAt);
      latestRelease = pickNewerRelease(latestRelease, sec.latestRelease);
    }

    return {
      ...project,
      stars: baseStars + extraStars,
      forks: baseForks + extraForks,
      language: primary?.language ?? project.fallback.language,
      pushedAt,
      latestRelease,
      isLiveMetric: Boolean(primary) || hasLiveSecondary,
    };
  });
}

export function shouldDisplayProjectStars(stars: number): boolean {
  return stars > 5;
}

export function formatRelativeTime(isoDate: string, nowMs = Date.now()): string {
  const target = Date.parse(isoDate);
  if (Number.isNaN(target)) return "recently";
  const diffDays = Math.max(0, Math.floor((nowMs - target) / 86_400_000));
  if (diffDays === 0) return "today";
  if (diffDays === 1) return "1d ago";
  if (diffDays < 30) return `${diffDays}d ago`;
  const diffMonths = Math.floor(diffDays / 30);
  if (diffMonths === 1) return "1mo ago";
  if (diffMonths < 12) return `${diffMonths}mo ago`;
  const diffYears = Math.floor(diffMonths / 12);
  return `${diffYears}y ago`;
}

async function fetchJson<T>(
  url: string,
  fetchImpl: typeof fetch,
  init: NextFetchInit
): Promise<T | null> {
  try {
    const res = await fetchImpl(url, {
      ...init,
      signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
    });
    if (!res.ok) return null;
    return (await res.json()) as T;
  } catch {
    return null;
  }
}

interface RawLiveFetchResult {
  repoMap: Map<string, LiveRepoStats>;
  userProfiles: Map<string, GitHubRestUser>;
  userStars: Map<string, number>;
  ownerTotals: Map<string, { stars: number; repos: number }>;
  source: "live" | "partial" | "fallback";
}

function buildGraphQLQuery(): string {
  return `
    query StudioLiveSnapshot {
      u0: user(login: "sizwinz") {
        login
        avatarUrl
        location
        bio
        isHireable
        followers { totalCount }
        repositories(first: 100, privacy: PUBLIC, ownerAffiliations: OWNER) {
          totalCount
          nodes {
            nameWithOwner
            isFork
            stargazerCount
            forkCount
            pushedAt
            primaryLanguage { name }
            latestRelease { tagName name url publishedAt }
          }
        }
      }
      u1: user(login: "divyviradiya2") {
        login
        avatarUrl
        location
        bio
        isHireable
        followers { totalCount }
        repositories(first: 100, privacy: PUBLIC, ownerAffiliations: OWNER) {
          totalCount
          nodes {
            nameWithOwner
            isFork
            stargazerCount
            forkCount
            pushedAt
            primaryLanguage { name }
            latestRelease { tagName name url publishedAt }
          }
        }
      }
      o0: organization(login: "DS-Labs-33") {
        login
        repositories(first: 50, privacy: PUBLIC) {
          totalCount
          nodes {
            nameWithOwner
            isFork
            stargazerCount
            forkCount
            pushedAt
            primaryLanguage { name }
            latestRelease { tagName name url publishedAt }
          }
        }
      }
      o1: organization(login: "PocketMC") {
        login
        repositories(first: 50, privacy: PUBLIC) {
          totalCount
          nodes {
            nameWithOwner
            isFork
            stargazerCount
            forkCount
            pushedAt
            primaryLanguage { name }
            latestRelease { tagName name url publishedAt }
          }
        }
      }
      o2: organization(login: "Forked-Win") {
        login
        repositories(first: 50, privacy: PUBLIC) {
          totalCount
          nodes {
            nameWithOwner
            isFork
            stargazerCount
            forkCount
            pushedAt
            primaryLanguage { name }
            latestRelease { tagName name url publishedAt }
          }
        }
      }
    }
  `;
}

function ingestGraphQLRepos(
  nodes: GraphQLRepoNode[] | undefined,
  repoMap: Map<string, LiveRepoStats>
): { stars: number; repos: number } {
  let ownerStars = 0;
  let ownerNonForkRepos = 0;
  for (const node of nodes ?? []) {
    if (!node.nameWithOwner) continue;
    const key = node.nameWithOwner.toLowerCase();
    const stars = node.stargazerCount ?? 0;
    const latestRelease =
      node.latestRelease?.tagName && node.latestRelease.url && node.latestRelease.publishedAt
        ? {
            tag: node.latestRelease.tagName,
            name: node.latestRelease.name || node.latestRelease.tagName,
            url: node.latestRelease.url,
            publishedAt: node.latestRelease.publishedAt,
          }
        : undefined;

    repoMap.set(key, {
      fullName: node.nameWithOwner,
      stars,
      forks: node.forkCount ?? 0,
      language: node.primaryLanguage?.name ?? null,
      pushedAt: node.pushedAt || new Date().toISOString(),
      latestRelease,
    });

    if (!node.isFork) {
      ownerStars += stars;
      ownerNonForkRepos += 1;
    }
  }
  return { stars: ownerStars, repos: ownerNonForkRepos };
}

async function fetchViaGraphQL(
  token: string,
  fetchImpl: typeof fetch
): Promise<RawLiveFetchResult | null> {
  const response = await fetchJson<{
    data?: Record<string, GraphQLUserNode | GraphQLOrgNode | null>;
    errors?: unknown[];
  }>(`${GITHUB_API_BASE}/graphql`, fetchImpl, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
      "User-Agent": "ds-labs-portfolio",
    },
    body: JSON.stringify({ query: buildGraphQLQuery() }),
    next: { revalidate: 3600, tags: ["github-live"] },
  });

  if (!response?.data) return null;

  const repoMap = new Map<string, LiveRepoStats>();
  const userProfiles = new Map<string, GitHubRestUser>();
  const userStars = new Map<string, number>();
  const ownerTotals = new Map<string, { stars: number; repos: number }>();

  for (const key of ["u0", "u1"]) {
    const user = response.data[key] as GraphQLUserNode | null | undefined;
    if (!user?.login) continue;
    const loginKey = user.login.toLowerCase();
    userProfiles.set(loginKey, {
      login: user.login,
      followers: user.followers?.totalCount ?? 0,
      public_repos: user.repositories?.totalCount ?? 0,
      avatar_url: user.avatarUrl,
      location: user.location,
      bio: user.bio,
      hireable: user.isHireable,
    });
    const totals = ingestGraphQLRepos(user.repositories?.nodes, repoMap);
    userStars.set(loginKey, totals.stars);
    ownerTotals.set(loginKey, totals);
  }

  for (const key of ["o0", "o1", "o2"]) {
    const org = response.data[key] as GraphQLOrgNode | null | undefined;
    if (!org?.login) continue;
    const totals = ingestGraphQLRepos(org.repositories?.nodes, repoMap);
    ownerTotals.set(org.login.toLowerCase(), totals);
  }

  const allOwners = [...GITHUB_TRACKED_USERS, ...GITHUB_TRACKED_ORGS].map((o) =>
    o.toLowerCase()
  );
  const allLoaded = allOwners.every((owner) => ownerTotals.has(owner));

  return {
    repoMap,
    userProfiles,
    userStars,
    ownerTotals,
    source: repoMap.size === 0 ? "fallback" : allLoaded ? "live" : "partial",
  };
}

async function fetchViaRest(fetchImpl: typeof fetch): Promise<RawLiveFetchResult> {
  const headers: HeadersInit = {
    Accept: "application/vnd.github+json",
    "User-Agent": "ds-labs-portfolio",
  };
  const nextOpts: NextFetchInit = {
    headers,
    next: { revalidate: 3600, tags: ["github-live"] },
  };

  const userPromises = GITHUB_TRACKED_USERS.map((u) =>
    fetchJson<GitHubRestUser>(`${GITHUB_API_BASE}/users/${u}`, fetchImpl, nextOpts)
  );
  const userRepoPromises = GITHUB_TRACKED_USERS.map((u) =>
    fetchJson<GitHubRestRepo[]>(
      `${GITHUB_API_BASE}/users/${u}/repos?per_page=100&sort=updated`,
      fetchImpl,
      nextOpts
    )
  );
  const orgRepoPromises = GITHUB_TRACKED_ORGS.map((org) =>
    fetchJson<GitHubRestRepo[]>(
      `${GITHUB_API_BASE}/orgs/${org}/repos?per_page=100&sort=updated`,
      fetchImpl,
      nextOpts
    )
  );

  const [users, userRepos, orgRepos] = await Promise.all([
    Promise.all(userPromises),
    Promise.all(userRepoPromises),
    Promise.all(orgRepoPromises),
  ]);

  const fallbackReleases = new Map<string, ReleaseSnapshot>();
  for (const project of CURATED_PROJECTS) {
    if (project.fallback.latestRelease) {
      fallbackReleases.set(project.repo.toLowerCase(), project.fallback.latestRelease);
    }
  }
  for (const [key, fallback] of Object.entries(SECONDARY_REPO_FALLBACKS)) {
    if (fallback.latestRelease) {
      fallbackReleases.set(key.toLowerCase(), fallback.latestRelease);
    }
  }

  const repoMap = new Map<string, LiveRepoStats>();
  const userProfiles = new Map<string, GitHubRestUser>();
  const userStars = new Map<string, number>();
  const ownerTotals = new Map<string, { stars: number; repos: number }>();
  let anySucceeded = false;

  GITHUB_TRACKED_USERS.forEach((login, idx) => {
    const loginKey = login.toLowerCase();
    const profile = users[idx];
    if (profile?.login) {
      anySucceeded = true;
      userProfiles.set(loginKey, profile);
    }

    const repos = userRepos[idx];
    if (Array.isArray(repos)) {
      anySucceeded = true;
      let starsForUser = 0;
      let nonForkCount = 0;
      for (const r of repos) {
        if (!r.full_name) continue;
        const key = r.full_name.toLowerCase();
        const stars = r.stargazers_count ?? 0;
        repoMap.set(key, {
          fullName: r.full_name,
          stars,
          forks: r.forks_count ?? 0,
          language: r.language ?? null,
          pushedAt: r.pushed_at || new Date().toISOString(),
          latestRelease: fallbackReleases.get(key),
        });
        if (!r.fork) {
          starsForUser += stars;
          nonForkCount += 1;
        }
      }
      userStars.set(loginKey, starsForUser);
      ownerTotals.set(loginKey, { stars: starsForUser, repos: nonForkCount });
    }
  });

  GITHUB_TRACKED_ORGS.forEach((org, idx) => {
    const orgKey = org.toLowerCase();
    const repos = orgRepos[idx];
    if (Array.isArray(repos)) {
      anySucceeded = true;
      let starsForOrg = 0;
      let nonForkCount = 0;
      for (const r of repos) {
        if (!r.full_name) continue;
        const key = r.full_name.toLowerCase();
        const stars = r.stargazers_count ?? 0;
        repoMap.set(key, {
          fullName: r.full_name,
          stars,
          forks: r.forks_count ?? 0,
          language: r.language ?? null,
          pushedAt: r.pushed_at || new Date().toISOString(),
          latestRelease: fallbackReleases.get(key),
        });
        if (!r.fork) {
          starsForOrg += stars;
          nonForkCount += 1;
        }
      }
      ownerTotals.set(orgKey, { stars: starsForOrg, repos: nonForkCount });
    }
  });

  let source: "live" | "partial" | "fallback" = "fallback";
  if (anySucceeded) {
    const allLoaded =
      users.every(Boolean) &&
      userRepos.every(Array.isArray) &&
      orgRepos.every(Array.isArray);
    source = allLoaded ? "live" : "partial";
  }

  return {
    repoMap,
    userProfiles,
    userStars,
    ownerTotals,
    source,
  };
}

function buildRecentReleases(
  projects: EnrichedProject[],
  liveRepos: Map<string, LiveRepoStats>
): RecentShipEntry[] {
  const entries = new Map<string, RecentShipEntry>();

  for (const project of projects) {
    const primaryRelease =
      liveRepos.get(project.repo.toLowerCase())?.latestRelease ??
      project.fallback.latestRelease;

    if (primaryRelease) {
      entries.set(primaryRelease.url, {
        repo: project.repo,
        title: project.title,
        tag: primaryRelease.tag,
        name: primaryRelease.name,
        url: primaryRelease.url,
        publishedAt: primaryRelease.publishedAt,
      });
    }

    for (const secondaryRepo of project.secondaryRepos ?? []) {
      const key = secondaryRepo.toLowerCase();
      const liveSecondary = liveRepos.get(key);
      const secRelease =
        liveSecondary?.latestRelease ?? SECONDARY_REPO_FALLBACKS[key]?.latestRelease;
      if (secRelease) {
        entries.set(secRelease.url, {
          repo: secondaryRepo,
          title: secondaryRepo.includes("linux-mac")
            ? `${project.title} (Linux/macOS)`
            : project.title,
          tag: secRelease.tag,
          name: secRelease.name,
          url: secRelease.url,
          publishedAt: secRelease.publishedAt,
        });
      }
    }
  }

  return Array.from(entries.values()).sort(
    (a, b) => Date.parse(b.publishedAt) - Date.parse(a.publishedAt)
  );
}

export async function getStudioLiveData(
  options: GetStudioLiveDataOptions = {}
): Promise<StudioLiveData> {
  const fetchImpl = options.fetchImpl ?? fetch;
  const token = options.token ?? process.env.GITHUB_TOKEN ?? "";

  let raw: RawLiveFetchResult | null = null;
  if (token) {
    raw = await fetchViaGraphQL(token, fetchImpl);
  }
  if (!raw) {
    raw = await fetchViaRest(fetchImpl);
  }

  const projects = mergeProjectsWithLiveStats(CURATED_PROJECTS, raw.repoMap);

  const founders: LiveFounderProfile[] = FOUNDERS.map((founder) => {
    const key = founder.username.toLowerCase();
    const liveUser = raw.userProfiles.get(key);
    const repoStars = raw.userStars.get(key);
    const baselineStars = OWNER_BASELINE_TOTALS[key]?.stars ?? 0;

    return {
      ...founder,
      followers: liveUser?.followers ?? founder.fallbackStats.followers,
      publicRepos: liveUser?.public_repos ?? founder.fallbackStats.publicRepos,
      totalStars: repoStars ?? baselineStars,
      avatarUrl: liveUser?.avatar_url || founder.fallbackStats.avatarUrl,
      location: liveUser?.location || founder.fallbackStats.location,
      bio: liveUser?.bio || founder.fallbackStats.bio,
      hireable:
        typeof liveUser?.hireable === "boolean"
          ? liveUser.hireable
          : founder.fallbackStats.hireable,
      isLiveMetric: Boolean(liveUser),
    };
  });

  // Combine live owner metrics with verified baseline for any rate-limited owner
  let totalStars = 0;
  let totalRepos = 0;
  const allOwners = [...GITHUB_TRACKED_USERS, ...GITHUB_TRACKED_ORGS].map((o) =>
    o.toLowerCase()
  );

  for (const owner of allOwners) {
    const liveOwner = raw.ownerTotals.get(owner);
    const baseline = OWNER_BASELINE_TOTALS[owner] ?? { stars: 0, repos: 0 };
    totalStars += liveOwner ? liveOwner.stars : baseline.stars;
    totalRepos += liveOwner ? liveOwner.repos : baseline.repos;
  }

  const recentReleases = buildRecentReleases(projects, raw.repoMap);

  return {
    projects,
    founders,
    recentReleases,
    aggregate: {
      totalStars,
      totalRepos,
      totalFollowers: founders.reduce((sum, f) => sum + f.followers, 0),
      ecosystemsCount: GITHUB_TRACKED_ORGS.length,
      syncedAt: new Date().toISOString(),
      source: raw.source,
    },
  };
}
