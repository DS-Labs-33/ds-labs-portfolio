"use client";

import { motion, Variants } from "framer-motion";
import Image from "next/image";

const team = [
  {
    name: "Sahaj Italiya",
    github: "https://github.com/sizwinz",
    website: "https://sahaj33.me",
    linktree: "https://linktr.ee/sahaj33",
    role: "AI & Backend Systems Lead",
    focus: "AI systems (RAG & multi-modal), Python/FastAPI backends, developer tooling, distributed systems",
    strength: "Architecting and shipping complex, reliable systems end-to-end from conception to production",
  },
  {
    name: "Divy Viradiya",
    github: "https://github.com/divyviradiya2",
    linktree: "https://linktr.ee/divyviradiya",
    role: "Systems & Native Engineering Lead",
    focus: "High-performance desktop apps (.NET 10 / Avalonia, C#, Rust Win32), socket streaming protocols (10Gbps Ethernet), native Android (Kotlin, Jetpack Compose)",
    strength: "Engineering ultra-fast native applications, hardware/socket protocols, and zero-overhead system utilities",
  },
];

export function About() {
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
      transition: { type: "spring", stiffness: 300, damping: 24 }
    },
  };

  return (
    <section id="about" className="py-32 px-6 relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/2 right-0 -translate-y-1/2 w-[600px] h-[600px] bg-[var(--accent)]/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="mb-24 grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={containerVariants}
          >
            <motion.p variants={itemVariants} className="text-sm uppercase tracking-wider text-[var(--accent)] mb-4 font-medium">
              About
            </motion.p>
            <motion.h2 variants={itemVariants} className="text-4xl md:text-5xl font-medium tracking-tight text-[var(--foreground)] mb-6">
              The studio.
            </motion.h2>
            <div className="max-w-2xl">
              <motion.p variants={itemVariants} className="text-xl text-[var(--foreground-muted)] leading-relaxed mb-6">
                DS Labs is a focused digital studio specializing in AI systems, high-performance web applications, native desktop software, and backend infrastructure.
              </motion.p>
              <motion.p variants={itemVariants} className="text-[var(--foreground-muted)] leading-relaxed">
                We&apos;re intentionally selective. Taking on fewer projects means giving each one
                the attention it deserves. No account managers, no handoffs between teams.
                When you work with us, you work directly with the people building your product.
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
        >
          <motion.h3 variants={itemVariants} className="text-sm uppercase tracking-wider text-[var(--foreground-subtle)] mb-8">
            The Team
          </motion.h3>
          <div className="grid md:grid-cols-2 gap-8">
            {team.map((member, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ y: -5, scale: 1.01 }}
                className="group p-8 bg-[var(--card-bg)] brutal-border brutal-shadow-hover transition-all duration-300 relative overflow-hidden flex flex-col justify-between"
              >
                <div className="relative z-10">
                  <div className="mb-6 flex justify-between items-start">
                    <div>
                      <h4 className="text-2xl font-medium text-[var(--foreground)] mb-1 group-hover:text-[var(--accent)] transition-colors">
                        {member.name}
                      </h4>
                      <p className="text-[var(--accent)] font-medium text-sm">{member.role}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      {member.website && (
                        <motion.a
                          whileHover={{ scale: 1.1, rotate: -5 }}
                          whileTap={{ scale: 0.9 }}
                          href={member.website}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-2 bg-[var(--card-bg)] text-[var(--foreground)] brutal-border brutal-shadow-hover transition-all"
                          aria-label={`${member.name}'s Website`}
                          title="Personal Portfolio"
                        >
                          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                          </svg>
                        </motion.a>
                      )}
                      {member.linktree && (
                        <motion.a
                          whileHover={{ scale: 1.1, rotate: 5 }}
                          whileTap={{ scale: 0.9 }}
                          href={member.linktree}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-2 bg-[var(--card-bg)] text-[var(--foreground)] brutal-border brutal-shadow-hover transition-all"
                          aria-label={`${member.name}'s Linktree`}
                          title="Linktree"
                        >
                          <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M13.51 7.21l3.77-3.77a.75.75 0 0 0-1.06-1.06l-3.47 3.47V1.75a.75.75 0 0 0-1.5 0v4.1L7.78 2.38a.75.75 0 0 0-1.06 1.06l3.77 3.77-4.14.7a.75.75 0 0 0 .25 1.48l4.65-.79v3.42l-4.72 2.72a.75.75 0 1 0 .75 1.3l3.97-2.29v7.49a.75.75 0 0 0 1.5 0v-7.49l3.97 2.29a.75.75 0 1 0 .75-1.3l-4.72-2.72V8.61l4.65.79a.75.75 0 0 0 .25-1.48l-4.14-.71z"/>
                          </svg>
                        </motion.a>
                      )}
                      <motion.a
                        whileHover={{ scale: 1.1, rotate: 5 }}
                        whileTap={{ scale: 0.9 }}
                        href={member.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 bg-[var(--card-bg)] text-[var(--foreground)] brutal-border brutal-shadow-hover transition-all"
                        aria-label={`${member.name}'s GitHub`}
                        title="GitHub Profile"
                      >
                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                          <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
                        </svg>
                      </motion.a>
                    </div>
                  </div>
                  <div className="space-y-4 text-sm">
                    <div>
                      <p className="text-[var(--foreground-subtle)] mb-1 font-medium">Focus</p>
                      <p className="text-[var(--foreground-muted)] leading-relaxed">{member.focus}</p>
                    </div>
                    <div>
                      <p className="text-[var(--foreground-subtle)] mb-1 font-medium">Strength</p>
                      <p className="text-[var(--foreground-muted)] leading-relaxed">{member.strength}</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
