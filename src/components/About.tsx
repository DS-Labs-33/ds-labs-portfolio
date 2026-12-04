"use client";

import { motion, Variants } from "framer-motion";
import Image from "next/image";
import { FOUNDERS } from "@/data/studio";
import { SITE_CONFIG } from "@/lib/site";
import type { LiveFounderProfile } from "@/lib/github";

interface AboutProps {
  founders?: LiveFounderProfile[];
}

export function About({ founders }: AboutProps) {
  const team: LiveFounderProfile[] =
    founders && founders.length > 0
      ? founders
      : FOUNDERS.map((f) => ({
          ...f,
          followers: f.fallbackStats.followers,
          publicRepos: f.fallbackStats.publicRepos,
          totalStars: 0,
          avatarUrl: f.fallbackStats.avatarUrl,
          location: f.fallbackStats.location,
          bio: f.fallbackStats.bio,
          hireable: f.fallbackStats.hireable,
          isLiveMetric: false,
        }));

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: "spring", stiffness: 300, damping: 24 },
    },
  };

  return (
    <section id="about" className="py-16 md:py-24 px-5 sm:px-6 relative overflow-hidden">
      <div className="absolute top-1/2 right-0 -translate-y-1/2 w-[600px] h-[600px] bg-[var(--accent)]/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="mb-20 grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={containerVariants}
          >
            <motion.p
              variants={itemVariants}
              className="text-sm uppercase tracking-wider text-[var(--accent)] mb-4 font-medium"
            >
              About
            </motion.p>
            <motion.h1
              variants={itemVariants}
              className="text-4xl md:text-5xl font-medium tracking-tight text-[var(--foreground)] mb-6"
            >
              The studio.
            </motion.h1>
            <div className="max-w-2xl">
              <motion.p
                variants={itemVariants}
                className="text-xl text-[var(--foreground-muted)] leading-relaxed mb-6"
              >
                {SITE_CONFIG.description}
              </motion.p>
              <motion.p
                variants={itemVariants}
                className="text-[var(--foreground-muted)] leading-relaxed"
              >
                We are intentionally selective. Taking on fewer projects means giving each one
                the engineering depth it deserves. No account managers, no handoffs between teams.
                When you work with us, you work directly with the engineers writing your software.
              </motion.p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ type: "spring", stiffness: 300, damping: 24, delay: 0.2 }}
            className="flex justify-center md:justify-end"
          >
            <Image
              src="/about-illustration.svg"
              alt="About Illustration"
              width={600}
              height={400}
              className="w-full max-w-md h-auto object-contain"
              unoptimized
            />
          </motion.div>
        </div>

        {/* Team */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={containerVariants}
          className="mb-20"
        >
          <motion.h2
            variants={itemVariants}
            className="text-sm font-mono uppercase tracking-wider text-[var(--foreground-subtle)] mb-8"
          >
            The Founders
          </motion.h2>
          <div className="grid md:grid-cols-2 gap-8">
            {team.map((member) => (
              <motion.div
                key={member.id}
                variants={itemVariants}
                whileHover={{ y: -4 }}
                className="group p-6 sm:p-8 bg-[var(--card-bg)] brutal-border brutal-shadow brutal-shadow-hover transition-all duration-300 relative overflow-hidden flex flex-col justify-between"
              >
                <div className="relative z-10">
                  <div className="mb-6 flex flex-wrap justify-between items-start gap-4">
                    <div>
                      <h3 className="text-2xl font-medium text-[var(--foreground)] mb-1">
                        {member.name}
                      </h3>
                      <p className="text-[var(--foreground-muted)] font-medium text-sm">
                        {member.role}
                      </p>
                      <p className="text-xs font-mono text-[var(--foreground-subtle)] mt-1">
                        @{member.username} · {member.location}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      {member.website && (
                        <a
                          href={member.website}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-2 bg-[var(--card-bg)] text-[var(--foreground)] brutal-border brutal-shadow-hover transition-all"
                          aria-label={`${member.name} website`}
                          title="Website"
                        >
                          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                          </svg>
                        </a>
                      )}
                      {member.linkedin && (
                        <a
                          href={member.linkedin}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-2 bg-[var(--card-bg)] text-[var(--foreground)] brutal-border brutal-shadow-hover transition-all"
                          aria-label={`${member.name} LinkedIn`}
                          title="LinkedIn"
                        >
                          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                          </svg>
                        </a>
                      )}
                      {member.linktree && (
                        <a
                          href={member.linktree}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-2 bg-[var(--card-bg)] text-[var(--foreground)] brutal-border brutal-shadow-hover transition-all"
                          aria-label={`${member.name} Linktree`}
                          title="Linktree"
                        >
                          <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M13.51 7.21l3.77-3.77a.75.75 0 0 0-1.06-1.06l-3.47 3.47V1.75a.75.75 0 0 0-1.5 0v4.1L7.78 2.38a.75.75 0 0 0-1.06 1.06l3.77 3.77-4.14.7a.75.75 0 0 0 .25 1.48l4.65-.79v3.42l-4.72 2.72a.75.75 0 1 0 .75 1.3l3.97-2.29v7.49a.75.75 0 0 0 1.5 0v-7.49l3.97 2.29a.75.75 0 1 0 .75-1.3l-4.72-2.72V8.61l4.65.79a.75.75 0 0 0 .25-1.48l-4.14-.71z" />
                          </svg>
                        </a>
                      )}
                      <a
                        href={member.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 bg-[var(--card-bg)] text-[var(--foreground)] brutal-border brutal-shadow-hover transition-all"
                        aria-label={`${member.name} GitHub`}
                        title="GitHub Profile"
                      >
                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                          <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
                        </svg>
                      </a>
                    </div>
                  </div>

                  {/* Live GitHub Metrics */}
                  <div className="grid grid-cols-3 gap-2 mb-6">
                    <div className="p-2 sm:p-2.5 bg-[var(--background-secondary)] brutal-border text-center min-w-0">
                      <p className="text-base sm:text-lg font-mono font-bold tabular-nums text-[var(--foreground)]">
                        {member.publicRepos}
                      </p>
                      <p className="text-[10px] sm:text-[11px] font-mono uppercase text-[var(--foreground-subtle)] truncate">
                        Repos
                      </p>
                    </div>
                    <div className="p-2 sm:p-2.5 bg-[var(--background-secondary)] brutal-border text-center min-w-0">
                      <p className="text-base sm:text-lg font-mono font-bold tabular-nums text-[var(--foreground)]">
                        {member.totalStars}
                      </p>
                      <p className="text-[10px] sm:text-[11px] font-mono uppercase text-[var(--foreground-subtle)] truncate">
                        Stars
                      </p>
                    </div>
                    <div className="p-2 sm:p-2.5 bg-[var(--background-secondary)] brutal-border text-center min-w-0">
                      <p className="text-base sm:text-lg font-mono font-bold tabular-nums text-[var(--foreground)]">
                        {member.followers}
                      </p>
                      <p className="text-[10px] sm:text-[11px] font-mono uppercase text-[var(--foreground-subtle)] truncate">
                        Followers
                      </p>
                    </div>
                  </div>

                  <div className="space-y-4 text-sm">
                    <div>
                      <p className="text-[var(--foreground-subtle)] mb-1 font-medium">Focus</p>
                      <p className="text-[var(--foreground-muted)] leading-relaxed">
                        {member.focus}
                      </p>
                    </div>
                    <div>
                      <p className="text-[var(--foreground-subtle)] mb-1 font-medium">Strength</p>
                      <p className="text-[var(--foreground-muted)] leading-relaxed">
                        {member.strength}
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Organizations & Ecosystems */}
        <div>
          <h2 className="text-sm font-mono uppercase tracking-wider text-[var(--foreground-subtle)] mb-8">
            Organizations &amp; Ecosystems
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {SITE_CONFIG.organizations.map((org) => (
              <a
                key={org.handle}
                href={org.url}
                target="_blank"
                rel="noopener noreferrer"
                className="p-6 bg-[var(--card-bg)] brutal-border brutal-shadow brutal-shadow-hover transition-all flex flex-col justify-between gap-4"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <h3 className="text-xl font-medium text-[var(--foreground)]">
                      {org.name}
                    </h3>
                    <span className="text-xs font-mono text-[var(--foreground-subtle)]">
                      @{org.handle}
                    </span>
                  </div>
                  <p className="text-xs font-mono uppercase text-[var(--foreground-subtle)] mb-3">
                    {org.role}
                  </p>
                  <p className="text-sm text-[var(--foreground-muted)] leading-relaxed">
                    {org.description}
                  </p>
                </div>
                <span className="text-xs font-mono text-[var(--foreground)] underline underline-offset-4">
                  Visit organization
                </span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
