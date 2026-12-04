import { formatRelativeTime, type StudioLiveData } from "@/lib/github";

interface LivePulseProps {
  liveData: StudioLiveData;
}

function formatShortUtcDate(isoDate: string): string {
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) return "Recent";
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  }).format(date);
}

export function LivePulse({ liveData }: LivePulseProps) {
  const { aggregate, recentReleases } = liveData;
  const refTimeMs = Date.parse(aggregate.syncedAt);
  const topReleases = recentReleases.slice(0, 4);

  const sourceLabel =
    aggregate.source === "live"
      ? "Live GitHub Sync"
      : aggregate.source === "partial"
        ? "Partial GitHub Sync"
        : "Verified Baseline";

  const metrics = [
    {
      label: "GitHub Stars",
      value: `${aggregate.totalStars}+`,
      detail: "Across studio & founders",
    },
    {
      label: "Public Repositories",
      value: String(aggregate.totalRepos),
      detail: "Open & client codebases",
    },
    {
      label: "Active Ecosystems",
      value: String(aggregate.ecosystemsCount),
      detail: "DS Labs · PocketMC · Forked.Win",
    },
    {
      label: "Latest Release",
      value: topReleases[0]?.tag ?? "Active",
      detail: topReleases[0]?.title ?? "Continuous shipping",
    },
  ];

  return (
    <section
      aria-label="Live studio metrics and recent releases"
      className="pt-10 md:pt-16 pb-4 px-5 sm:px-6"
    >
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-8">
          <div>
            <p className="text-sm uppercase tracking-wider text-[var(--accent)] mb-2 font-medium">
              Selected Work
            </p>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-medium tracking-tight text-[var(--foreground)]">
              Projects we&apos;re proud of.
            </h1>
          </div>
          <p className="text-xs font-mono text-[var(--foreground-subtle)]">
            {sourceLabel} · Synced {formatRelativeTime(aggregate.syncedAt, refTimeMs)}
          </p>
        </div>

        {/* 4 Key Counters */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-10">
          {metrics.map((item) => (
            <div
              key={item.label}
              className="p-4 sm:p-5 bg-[var(--card-bg)] brutal-border brutal-shadow min-w-0"
            >
              <p className="text-[11px] sm:text-xs font-mono uppercase tracking-wider text-[var(--foreground-subtle)] mb-2">
                {item.label}
              </p>
              <p className="text-2xl sm:text-3xl font-mono font-bold tabular-nums text-[var(--foreground)] mb-1 break-words">
                {item.value}
              </p>
              <p className="text-xs text-[var(--foreground-muted)]">{item.detail}</p>
            </div>
          ))}
        </div>

        {/* Recent Releases */}
        {topReleases.length > 0 && (
          <div className="mb-6">
            <h2 className="text-xs font-mono uppercase tracking-wider text-[var(--foreground-subtle)] mb-4">
              Recent GitHub Releases
            </h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {topReleases.map((release) => (
                <a
                  key={release.url}
                  href={release.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group p-4 bg-[var(--card-bg)] brutal-border brutal-shadow-hover transition-all flex flex-col justify-between gap-2"
                >
                  <div className="flex items-center justify-between gap-2 text-xs font-mono">
                    <span className="font-bold text-[var(--foreground)]">
                      {release.tag}
                    </span>
                    <span className="text-[var(--foreground-subtle)]">
                      {formatShortUtcDate(release.publishedAt)}
                    </span>
                  </div>
                  <p className="text-sm font-medium text-[var(--foreground)] group-hover:underline">
                    {release.title}
                  </p>
                  <p className="text-xs font-mono text-[var(--foreground-muted)] truncate">
                    {release.repo}
                  </p>
                </a>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
