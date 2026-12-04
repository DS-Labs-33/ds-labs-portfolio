import test from "node:test";
import assert from "node:assert/strict";
import {
  getStudioLiveData,
  mergeProjectsWithLiveStats,
  type LiveRepoStats,
} from "./github.ts";
import type { CuratedProject } from "../data/studio.ts";

test("mergeProjectsWithLiveStats combines primary and secondary repo live stars and newest release", () => {
  const sampleProjects: CuratedProject[] = [
    {
      slug: "pocketmc",
      title: "PocketMC",
      category: "desktop-app",
      tier: "featured",
      description: "Test description",
      tech: ["C#", ".NET 8"],
      repo: "PocketMC/pocket-mc-windows",
      secondaryRepos: ["PocketMC/pocket-mc-linux-mac"],
      githubUrl: "https://github.com/PocketMC/pocket-mc-windows",
      fallback: {
        stars: 48,
        forks: 4,
        language: "C#",
        pushedAt: "2026-09-01T00:00:00Z",
      },
    },
  ];

  const liveMap = new Map<string, LiveRepoStats>([
    [
      "pocketmc/pocket-mc-windows",
      {
        fullName: "PocketMC/pocket-mc-windows",
        stars: 52,
        forks: 6,
        language: "C#",
        pushedAt: "2026-12-02T17:44:41Z",
        latestRelease: {
          tag: "v1.9.10",
          name: "PocketMC v1.9.10",
          url: "https://github.com/PocketMC/pocket-mc-windows/releases/tag/v1.9.10",
          publishedAt: "2026-09-30T10:57:16Z",
        },
      },
    ],
    [
      "pocketmc/pocket-mc-linux-mac",
      {
        fullName: "PocketMC/pocket-mc-linux-mac",
        stars: 7,
        forks: 1,
        language: "C#",
        pushedAt: "2026-11-26T12:04:17Z",
        latestRelease: {
          tag: "v1.0.4.0",
          name: "PocketMC v1.0.4.0",
          url: "https://github.com/PocketMC/pocket-mc-linux-mac/releases/tag/v1.0.4.0",
          publishedAt: "2026-11-26T12:04:17Z",
        },
      },
    ],
  ]);

  const [merged] = mergeProjectsWithLiveStats(sampleProjects, liveMap);

  assert.equal(merged.stars, 59);
  assert.equal(merged.forks, 7);
  assert.equal(merged.isLiveMetric, true);
  assert.equal(merged.latestRelease?.tag, "v1.0.4.0");
  assert.equal(merged.pushedAt, "2026-12-02T17:44:41Z");
});

test("getStudioLiveData returns verified fallback payload when GitHub API fails with 403", async () => {
  const failingFetch: typeof fetch = async () =>
    new Response(JSON.stringify({ message: "API rate limit exceeded" }), {
      status: 403,
      headers: { "content-type": "application/json" },
    });

  const data = await getStudioLiveData({ fetchImpl: failingFetch, token: "" });

  assert.equal(data.aggregate.source, "fallback");
  assert.ok(data.projects.length >= 20);
  const ether = data.projects.find((p) => p.slug === "ethertransfer");
  assert.equal(ether?.stars, 100);
  assert.equal(data.founders.length, 2);
  assert.ok(data.recentReleases.length >= 4);
  assert.ok(
    Date.parse(data.recentReleases[0].publishedAt) >=
      Date.parse(data.recentReleases[1].publishedAt)
  );
});

test("getStudioLiveData GraphQL mode preserves separate releases for primary and secondary repos", async () => {
  const mockGraphQLFetch: typeof fetch = async () =>
    new Response(
      JSON.stringify({
        data: {
          u0: {
            login: "sizwinz",
            avatarUrl: "https://example.com/sahaj.png",
            location: "Gujarat, India",
            bio: "Builder",
            isHireable: true,
            followers: { totalCount: 20 },
            repositories: {
              totalCount: 33,
              nodes: [
                {
                  nameWithOwner: "sizwinz/FolderPainter",
                  isFork: false,
                  stargazerCount: 14,
                  forkCount: 2,
                  pushedAt: "2026-12-03T10:00:00Z",
                  primaryLanguage: { name: "TypeScript" },
                  latestRelease: {
                    tagName: "v0.2.5",
                    name: "FolderPainter v0.2.5",
                    url: "https://github.com/sizwinz/FolderPainter/releases/tag/v0.2.5",
                    publishedAt: "2026-12-03T10:00:00Z",
                  },
                },
              ],
            },
          },
          u1: {
            login: "divyviradiya2",
            avatarUrl: "https://example.com/divy.png",
            location: "Surat, Gujarat",
            bio: "Systems",
            isHireable: false,
            followers: { totalCount: 12 },
            repositories: {
              totalCount: 13,
              nodes: [
                {
                  nameWithOwner: "divyviradiya2/ethertransfer",
                  isFork: false,
                  stargazerCount: 112,
                  forkCount: 3,
                  pushedAt: "2026-12-01T10:00:00Z",
                  primaryLanguage: { name: "C#" },
                  latestRelease: {
                    tagName: "v0.3.0",
                    name: "EtherTransfer v0.3.0",
                    url: "https://github.com/divyviradiya2/ethertransfer/releases/tag/v0.3.0",
                    publishedAt: "2026-08-24T14:40:27Z",
                  },
                },
              ],
            },
          },
          o0: { login: "DS-Labs-33", repositories: { totalCount: 5, nodes: [] } },
          o1: {
            login: "PocketMC",
            repositories: {
              totalCount: 9,
              nodes: [
                {
                  nameWithOwner: "PocketMC/pocket-mc-windows",
                  isFork: false,
                  stargazerCount: 55,
                  forkCount: 5,
                  pushedAt: "2026-12-02T17:44:41Z",
                  primaryLanguage: { name: "C#" },
                  latestRelease: {
                    tagName: "v1.9.10",
                    name: "PocketMC v1.9.10",
                    url: "https://github.com/PocketMC/pocket-mc-windows/releases/tag/v1.9.10",
                    publishedAt: "2026-09-30T10:57:16Z",
                  },
                },
                {
                  nameWithOwner: "PocketMC/pocket-mc-linux-mac",
                  isFork: false,
                  stargazerCount: 8,
                  forkCount: 1,
                  pushedAt: "2026-11-26T12:04:17Z",
                  primaryLanguage: { name: "C#" },
                  latestRelease: {
                    tagName: "v1.0.4.0",
                    name: "PocketMC v1.0.4.0",
                    url: "https://github.com/PocketMC/pocket-mc-linux-mac/releases/tag/v1.0.4.0",
                    publishedAt: "2026-11-26T12:04:17Z",
                  },
                },
              ],
            },
          },
          o2: { login: "Forked-Win", repositories: { totalCount: 2, nodes: [] } },
        },
      }),
      { status: 200, headers: { "content-type": "application/json" } }
    );

  const data = await getStudioLiveData({
    token: "ghp_test_token",
    fetchImpl: mockGraphQLFetch,
  });

  assert.equal(data.aggregate.source, "live");
  assert.equal(data.aggregate.totalStars, 189);
  assert.equal(data.recentReleases[0].tag, "v0.2.5");
  assert.ok(
    data.recentReleases.some((r) => r.repo === "PocketMC/pocket-mc-windows" && r.tag === "v1.9.10")
  );
  assert.ok(
    data.recentReleases.some((r) => r.repo === "PocketMC/pocket-mc-linux-mac" && r.tag === "v1.0.4.0")
  );
});

test("getStudioLiveData preserves baseline counts for rate-limited owners during partial REST sync", async () => {
  const partialFetch: typeof fetch = async (input) => {
    const url = String(input);
    if (url.endsWith("/users/sizwinz")) {
      return new Response(
        JSON.stringify({ login: "sizwinz", followers: 16, public_repos: 32 }),
        { status: 200, headers: { "content-type": "application/json" } }
      );
    }
    if (url.includes("/users/sizwinz/repos")) {
      return new Response(
        JSON.stringify([
          {
            full_name: "sizwinz/FolderPainter",
            fork: false,
            stargazers_count: 10,
            forks_count: 1,
            language: "TypeScript",
            pushed_at: "2026-12-03T10:00:00Z",
          },
        ]),
        { status: 200, headers: { "content-type": "application/json" } }
      );
    }
    return new Response(JSON.stringify({ message: "API rate limit exceeded" }), {
      status: 403,
      headers: { "content-type": "application/json" },
    });
  };

  const data = await getStudioLiveData({ fetchImpl: partialFetch, token: "" });

  assert.equal(data.aggregate.source, "partial");
  assert.equal(data.aggregate.totalStars, 193);
  assert.equal(data.aggregate.totalRepos, 25);
  const pocketmc = data.projects.find((p) => p.slug === "pocketmc");
  assert.equal(pocketmc?.stars, 55);
});

test("shouldDisplayProjectStars only shows star counts strictly greater than 5", async () => {
  const { shouldDisplayProjectStars } = await import("./github.ts");
  assert.equal(shouldDisplayProjectStars(0), false);
  assert.equal(shouldDisplayProjectStars(5), false);
  assert.equal(shouldDisplayProjectStars(6), true);
  assert.equal(shouldDisplayProjectStars(100), true);
});
