"use client";

import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";
import Link from "next/link";
import React, { useMemo, useRef, useState } from "react";
import {
  mapCategoryToFilterGroup,
  PROJECT_FILTER_LABELS,
  type EnrichedProject,
  type ProjectFilterGroup,
} from "@/data/studio";
import { formatRelativeTime, shouldDisplayProjectStars } from "@/lib/github";

type SortMode = "curated" | "stars" | "recent";

interface SelectedWorkProps {
  projects: EnrichedProject[];
  mode?: "preview" | "full";
  referenceTimestamp?: string;
}

function TiltCard({
  children,
  className,
  padding = "p-8",
}: {
  children: React.ReactNode;
  className?: string;
  padding?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const mouseXSpring = useSpring(x, { stiffness: 300, damping: 30 });
  const mouseYSpring = useSpring(y, { stiffness: 300, damping: 30 });
  const rotateX = useMotionTemplate`${mouseYSpring}deg`;
  const rotateY = useMotionTemplate`${mouseXSpring}deg`;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || !ref.current) return;
    if (typeof window !== "undefined" && window.matchMedia("(pointer: coarse)").matches) {
      return;
    }
    const rect = ref.current.getBoundingClientRect();
    const xPct = (e.clientX - rect.left) / rect.width - 0.5;
    const yPct = (e.clientY - rect.top) / rect.height - 0.5;
    x.set(xPct * 5);
    y.set(yPct * -5);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      initial={false}
      style={prefersReducedMotion ? undefined : { perspective: 1200 }}
      className={className}
    >
      <motion.div
        ref={ref}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={prefersReducedMotion ? undefined : { rotateX, rotateY }}
        whileHover={prefersReducedMotion ? undefined : { scale: 1.01 }}
        transition={{ type: "spring", stiffness: 400, damping: 30 }}
        className="h-full w-full bg-[var(--card-bg)] text-[var(--foreground)] brutal-border brutal-shadow-hover relative group"
      >
        <div className={`h-full w-full relative z-10 ${padding}`}>{children}</div>
      </motion.div>
    </motion.div>
  );
}

function ProjectMetaLine({
  project,
  refTimeMs,
}: {
  project: EnrichedProject;
  refTimeMs: number;
}) {
  const parts: string[] = [project.category.replace("-", " ")];
  if (shouldDisplayProjectStars(project.stars)) {
    parts.push(`${project.stars} stars`);
  }
  if (project.latestRelease) {
    parts.push(project.latestRelease.tag);
  }
  parts.push(`Updated ${formatRelativeTime(project.pushedAt, refTimeMs)}`);

  return (
    <p className="text-xs font-mono text-[var(--foreground-subtle)]">
      {parts.join(" · ")}
      {project.latestRelease && (
        <>
          {" · "}
          <a
            href={project.latestRelease.url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[var(--foreground)] underline underline-offset-2"
          >
            Release notes
          </a>
        </>
      )}
    </p>
  );
}

function ProjectActionLinks({
  project,
  compact = false,
}: {
  project: EnrichedProject;
  compact?: boolean;
}) {
  if (compact) {
    return (
      <div className="flex flex-wrap items-center gap-5">
        {project.liveUrl && (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--foreground)] hover:underline"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
            </svg>
            {project.category === "website" ? "Website" : "Live Demo"}
          </a>
        )}
        <a
          href={project.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--foreground-muted)] hover:text-[var(--foreground)] transition-colors"
        >
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
            <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
          </svg>
          GitHub
        </a>
      </div>
    );
  }

  return (
    <div className="flex flex-wrap items-center gap-4 shrink-0 mt-6 lg:mt-0">
      {project.liveUrl && (
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-5 py-3 bg-[var(--foreground)] text-[var(--background)] font-medium brutal-shadow-hover transition-all"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
          </svg>
          {project.category === "website" || project.slug === "pocketmc"
            ? "Visit Website"
            : "Live Demo"}
        </a>
      )}
      <a
        href={project.githubUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 px-5 py-3 bg-[var(--card-bg)] text-[var(--foreground)] font-medium brutal-border brutal-shadow-hover transition-all"
      >
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
        </svg>
        GitHub
      </a>
    </div>
  );
}

function FeaturedCard({
  project,
  refTimeMs,
}: {
  project: EnrichedProject;
  refTimeMs: number;
}) {
  return (
    <TiltCard padding="p-6 sm:p-8 md:p-10">
      <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6 lg:gap-8">
        <div className="flex-1 min-w-0">
          <div className="mb-4">
            <h3 className="text-2xl sm:text-3xl font-medium text-[var(--foreground)] tracking-tight mb-2">
              {project.title}
            </h3>
            <ProjectMetaLine project={project} refTimeMs={refTimeMs} />
          </div>

          <p className="text-base sm:text-xl text-[var(--foreground-muted)] mb-6 leading-relaxed">
            {project.description}
          </p>

          {(project.problem || project.outcome) && (
            <div className="grid md:grid-cols-2 gap-6 mb-6 pt-4 border-t border-[var(--border-subtle)]">
              {project.problem && (
                <div>
                  <p className="text-[var(--foreground-subtle)] text-xs mb-1.5 uppercase tracking-wider font-mono font-medium">
                    The Problem
                  </p>
                  <p className="text-sm text-[var(--foreground-muted)] leading-relaxed">
                    {project.problem}
                  </p>
                </div>
              )}
              {project.outcome && (
                <div>
                  <p className="text-[var(--foreground-subtle)] text-xs mb-1.5 uppercase tracking-wider font-mono font-medium">
                    The Outcome
                  </p>
                  <p className="text-sm text-[var(--foreground)] leading-relaxed">
                    {project.outcome}
                  </p>
                </div>
              )}
            </div>
          )}

          <p className="text-xs font-mono text-[var(--foreground-muted)]">
            {project.tech.join(" · ")}
          </p>
        </div>

        <ProjectActionLinks project={project} />
      </div>
    </TiltCard>
  );
}

function CompactProjectCard({
  project,
  refTimeMs,
}: {
  project: EnrichedProject;
  refTimeMs: number;
}) {
  return (
    <TiltCard padding="p-6">
      <div className="flex flex-col h-full justify-between">
        <div>
          <h3 className="text-xl font-medium text-[var(--foreground)] mb-1">
            {project.title}
          </h3>
          <div className="mb-4">
            <ProjectMetaLine project={project} refTimeMs={refTimeMs} />
          </div>
          <p className="text-sm text-[var(--foreground-muted)] mb-5 leading-relaxed">
            {project.description}
          </p>
        </div>

        <div>
          <p className="text-xs font-mono text-[var(--foreground-subtle)] mb-5">
            {project.tech.join(" · ")}
          </p>
          <ProjectActionLinks project={project} compact />
        </div>
      </div>
    </TiltCard>
  );
}

export function SelectedWork({
  projects,
  mode = "full",
  referenceTimestamp,
}: SelectedWorkProps) {
  const [activeFilter, setActiveFilter] = useState<ProjectFilterGroup>("all");
  const [sortMode, setSortMode] = useState<SortMode>("curated");
  const refTimeMs = referenceTimestamp ? Date.parse(referenceTimestamp) : Date.UTC(2026, 11, 4);

  const filterCounts = useMemo(() => {
    const counts: Record<ProjectFilterGroup, number> = {
      all: projects.length,
      desktop: 0,
      "ai-web": 0,
      websites: 0,
      mobile: 0,
      tools: 0,
    };
    for (const p of projects) {
      counts[mapCategoryToFilterGroup(p.category)] += 1;
    }
    return counts;
  }, [projects]);

  const filteredAndSorted = useMemo(() => {
    const list =
      activeFilter === "all"
        ? [...projects]
        : projects.filter((p) => mapCategoryToFilterGroup(p.category) === activeFilter);

    if (sortMode === "stars") {
      list.sort((a, b) => b.stars - a.stars || Date.parse(b.pushedAt) - Date.parse(a.pushedAt));
    } else if (sortMode === "recent") {
      list.sort((a, b) => Date.parse(b.pushedAt) - Date.parse(a.pushedAt));
    }
    return list;
  }, [projects, activeFilter, sortMode]);

  const featuredProjects = useMemo(
    () => projects.filter((p) => p.tier === "featured"),
    [projects]
  );
  const coreProjects = useMemo(
    () => projects.filter((p) => p.tier === "core"),
    [projects]
  );
  const experimentalProjects = useMemo(
    () => projects.filter((p) => p.tier === "experiment"),
    [projects]
  );

  if (mode === "preview") {
    const previewProjects = featuredProjects.slice(0, 4);

    return (
      <section
        id="work"
        className="py-24 px-6 bg-[var(--background)] text-[var(--foreground)] relative overflow-hidden"
      >
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <h2 className="text-4xl md:text-5xl font-medium tracking-tight text-[var(--foreground)] mb-4">
                Flagship systems we have shipped.
              </h2>
              <p className="text-lg text-[var(--foreground-muted)]">
                Each build balances engineering rigor, measurable outcomes, and clean UX.
              </p>
            </div>
            <Link
              href="/work"
              className="inline-flex items-center gap-2 px-5 py-3 bg-[var(--card-bg)] text-[var(--foreground)] font-semibold brutal-border brutal-shadow brutal-shadow-hover transition-all self-start md:self-auto shrink-0"
            >
              View all {projects.length} systems
            </Link>
          </div>

          <div className="space-y-8">
            {previewProjects.map((project) => (
              <FeaturedCard
                key={project.slug}
                project={project}
                refTimeMs={refTimeMs}
              />
            ))}
          </div>
        </div>
      </section>
    );
  }

  const showGroupedLayout = activeFilter === "all" && sortMode === "curated";

  return (
    <section
      id="work"
      className="py-12 px-5 sm:px-6 bg-[var(--background)] text-[var(--foreground)] relative overflow-hidden"
    >
      <div className="max-w-6xl mx-auto relative z-10">
        {/* Filter & Sort Controls */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 pb-8 mb-10 border-b border-[var(--border-subtle)]">
          <div className="flex flex-wrap gap-4" role="group" aria-label="Filter projects by category">
            {(Object.keys(PROJECT_FILTER_LABELS) as ProjectFilterGroup[]).map((group) => {
              const isSelected = activeFilter === group;
              return (
                <button
                  key={group}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setActiveFilter(group)}
                  className={`pb-1 text-xs font-mono uppercase tracking-wider transition-colors cursor-pointer ${
                    isSelected
                      ? "text-[var(--foreground)] font-bold border-b-2 border-[var(--foreground)]"
                      : "text-[var(--foreground-muted)] hover:text-[var(--foreground)]"
                  }`}
                >
                  {PROJECT_FILTER_LABELS[group]} ({filterCounts[group]})
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <label
              htmlFor="work-sort"
              className="text-xs font-mono uppercase tracking-wider text-[var(--foreground-subtle)]"
            >
              Sort:
            </label>
            <select
              id="work-sort"
              value={sortMode}
              onChange={(e) => setSortMode(e.target.value as SortMode)}
              className="px-3 py-1.5 text-xs font-mono bg-[var(--card-bg)] text-[var(--foreground)] brutal-border cursor-pointer"
            >
              <option value="curated">Curated</option>
              <option value="stars">Most Starred</option>
              <option value="recent">Recently Updated</option>
            </select>
          </div>
        </div>

        {showGroupedLayout ? (
          <>
            <div className="space-y-8 mb-24">
              {featuredProjects.map((project) => (
                <FeaturedCard
                  key={project.slug}
                  project={project}
                  refTimeMs={refTimeMs}
                />
              ))}
            </div>

            <div className="mb-24">
              <h2 className="text-2xl font-medium tracking-tight text-[var(--foreground)] mb-8 flex items-center gap-3">
                More Systems
                <div className="h-[1px] flex-1 bg-[var(--border-subtle)]" />
              </h2>
              <div className="grid md:grid-cols-2 gap-6">
                {coreProjects.map((project) => (
                  <CompactProjectCard
                    key={project.slug}
                    project={project}
                    refTimeMs={refTimeMs}
                  />
                ))}
              </div>
            </div>

            {experimentalProjects.length > 0 && (
              <div>
                <h2 className="text-2xl font-medium tracking-tight text-[var(--foreground)] mb-8 flex items-center gap-3">
                  Open Source &amp; Experiments
                  <div className="h-[1px] flex-1 bg-[var(--border-subtle)]" />
                </h2>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {experimentalProjects.map((project) => (
                    <CompactProjectCard
                      key={project.slug}
                      project={project}
                      refTimeMs={refTimeMs}
                    />
                  ))}
                </div>
              </div>
            )}
          </>
        ) : (
          <div className="grid md:grid-cols-2 gap-6 pb-16">
            {filteredAndSorted.map((project) => (
              <CompactProjectCard
                key={project.slug}
                project={project}
                refTimeMs={refTimeMs}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
