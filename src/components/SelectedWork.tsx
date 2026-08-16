"use client";

import { motion, useMotionTemplate, useMotionValue, useSpring } from "framer-motion";
import React, { useRef } from "react";

const projects = [
  {
    title: "PocketMC",
    type: "desktop-app",
    description: "Windows & cross-platform desktop application ecosystem to locally manage, run, back up, and share Minecraft Java and Bedrock Edition servers without terminal complexity.",
    problem: "Hosting Minecraft servers locally required fragmented CLI commands, manual Java/PHP version management, router port-forwarding, and risky backup procedures.",
    outcome: "Built a native WPF & Avalonia .NET 8 desktop suite with Adoptium Java 8–25 provisioning, automated Playit.gg/Cloudflared tunnels, multi-cloud backups, Modrinth/CurseForge marketplace, and a remote web dashboard with AI session summaries.",
    tech: ["C#", ".NET 8", "WPF", "Avalonia", "Playit.gg", "Cloudflare"],
    github: "https://github.com/PocketMC/pocket-mc-windows",
    live: "https://pocketmc.github.io/pocket-mc-website/",
    featured: true,
  },
  {
    title: "EtherTransfer",
    type: "desktop-app",
    description: "High-performance native cross-platform application to transfer massive folder hierarchies between PCs via direct Ethernet cable at 1Gbps / 10Gbps link speed without a router or DHCP server.",
    problem: "Transferring gigabytes of project files over Wi-Fi or USB drives was painfully slow and required manual network sharing setups or router infrastructure.",
    outcome: "Engineered a plug-and-play desktop client with custom UDP peer auto-discovery and an optimized streaming TCP socket protocol that saturates 10Gbps Ethernet links with zero memory bloat.",
    tech: [".NET 10", "C#", "Avalonia UI", "TCP/UDP Sockets", "Cross-Platform", "Windows", "Linux"],
    github: "https://github.com/divyviradiya2/ethertransfer",
    live: "https://divyviradiya2.github.io/ethertransfer/",
    featured: true,
  },
  {
    title: "Campus Assistant",
    type: "ai-system",
    description: "Language-agnostic, multilingual RAG AI assistant for educational institutions answering student queries in 7+ Indian languages with document ingestion and admin analytics.",
    problem: "Campus administration offices get overwhelmed answering hundreds of repetitive inquiries from students more comfortable in regional languages.",
    outcome: "Engineered an award-winning RAG pipeline (TechSprint GDGOC EdTech Track Winner) with Google Gemini 2.5 Flash, ChromaDB, FastAPI, Next.js, and zero-cost regional translation.",
    tech: ["Python", "FastAPI", "Next.js", "Google Gemini", "ChromaDB", "LangChain", "Docker"],
    github: "https://github.com/DS-Labs-33/Campus-Assistant",
    featured: true,
  },
  {
    title: "Blue Can Coffee",
    type: "website",
    description: "A premium, mobile-first digital storefront and brand experience for Surat's finest specialty coffee roaster.",
    problem: "A specialty coffee brand needed an online presence that mirrored their physical ambiance, with fast menu browsing, social proof, and local SEO discovery.",
    outcome: "Delivered a high-performance React 18/TypeScript web experience with smooth Framer Motion animations, smart filterable menu, Zomato/Swiggy integration, and JSON-LD schema.",
    tech: ["React 18", "TypeScript", "Vite", "Tailwind CSS", "Framer Motion", "Shadcn/UI"],
    github: "https://github.com/DS-Labs-33/Blue-Can-Coffee",
    live: "https://bluecancoffee.vercel.app/",
    featured: true,
  },
  {
    title: "StudySage",
    type: "desktop-app",
    description: "Privacy-first offline AI study assistant with on-device note summarization, OpenCV OCR for handwritten text, MCQ generation, and executive PDF export.",
    problem: "Students and researchers needed reliable AI document summarization and test generation without transmitting sensitive notes to third-party cloud APIs.",
    outcome: "Built a local-first multi-interface application (React SPA, Streamlit, Desktop GUI, Telegram, CLI) powered by on-device Seq2Seq models and OpenCV preprocessing.",
    tech: ["Python", "Transformers", "FastAPI", "OpenCV OCR", "PyTorch", "React"],
    github: "https://github.com/sizwinz/StudySage-Offline-Online-AI-Note-Assistant",
    live: "https://studysage-sahaj33.streamlit.app/",
    featured: true,
  },
  {
    title: "Photo Fix",
    type: "desktop-app",
    description: "Ultra-lightweight native Windows photo sorting utility in Rust with Rayon multi-core EXIF parsing and Win32 GUI, running under 15 MB RAM.",
    tech: ["Rust", "Win32 GUI", "Rayon", "EXIF Parsing", "Multi-Threading"],
    github: "https://github.com/divyviradiya2/photo-fix",
    featured: false,
  },
  {
    title: "DocuVerify",
    type: "mobile-app",
    description: "Offline-first smart Android document assistant with on-device ML Kit OCR and Google Gemini 1.5 Flash AI analysis for physical mail, receipts, and bills.",
    tech: ["Kotlin", "Jetpack Compose", "Google Gemini", "ML Kit OCR", "Room DB"],
    github: "https://github.com/divyviradiya2/DocuVerify",
    featured: false,
  },
  {
    title: "Enso Coffee",
    type: "website",
    description: "A digital sanctuary for Katargam's specialty coffee house featuring interactive digital menu, AOS animations, and Local SEO schema.",
    tech: ["React 18", "TypeScript", "Vite", "Tailwind CSS", "Shadcn/UI", "AOS"],
    github: "https://github.com/DS-Labs-33/enso-coffee",
    live: "https://ensocoffee.vercel.app/",
    featured: false,
  },
  {
    title: "GitFetch",
    type: "web-app",
    description: "Developer profile intelligence platform turning GitHub repositories into visual dashboards, structured Markdown exports, and LLM-ready context.",
    tech: ["TypeScript", "React 19", "Vite", "Tailwind CSS", "GitHub API"],
    github: "https://github.com/sizwinz/GitFetch",
    featured: false,
  },
  {
    title: "MSM",
    type: "cli-tool",
    description: "Terminal-native Minecraft server management suite for Termux and Linux with WAL-mode SQLite telemetry, watchdog auto-restart, and Zip-Slip defense.",
    tech: ["Python 3.10+", "SQLite (WAL)", "screen", "psutil", "Playit.gg", "ngrok"],
    github: "https://github.com/sizwinz/MSM-minecraft-server-manager-termux",
    featured: false,
  },
  {
    title: "SkillWise",
    type: "web-app",
    description: "AI career transition intelligence engine analyzing resumes to detect skill gaps and generate interactive 6-month learning roadmaps.",
    tech: ["Python", "Streamlit", "Google Gemini", "Plotly", "PyMuPDF"],
    github: "https://github.com/sizwinz/SkillWise",
    live: "https://skillwise-sahaj33.streamlit.app/",
    featured: false,
  },
  {
    title: "ReleaseWave",
    type: "cli-tool",
    description: "Agentic changelog generator that analyzes git diffs and synthesizes multi-audience release notes in a single CLI command.",
    tech: ["Python", "PyPI", "AI/LLMs", "Git Engine"],
    github: "https://github.com/sizwinz/releasewave",
    experiment: true,
    featured: false,
  },
  {
    title: "ServerPulse",
    type: "discord-bot",
    description: "Real-time Discord analytics bot with AI-generated Pulse reports, raid anomaly detection, and Redis-cached leaderboards.",
    tech: ["Python", "discord.py", "MongoDB", "Redis", "Docker"],
    github: "https://github.com/sizwinz/ServerPulse",
    experiment: true,
    featured: false,
  },
  {
    title: "SaaS Inspector",
    type: "web-app",
    description: "Evidence-backed micro-SaaS idea validation engine with 10 market scanners analyzing search volume, competitor landscape, and community sentiment.",
    tech: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "Redis"],
    github: "https://github.com/sizwinz/SaaS-Inspector",
    experiment: true,
    featured: false,
  },
  {
    title: "YT-DLP Downloader",
    type: "web-app",
    description: "Streamlit web tool for high-speed video and audio stream extraction with format selection and metadata embedding.",
    tech: ["Python", "Streamlit", "yt-dlp", "FFmpeg"],
    github: "https://github.com/sizwinz/Streamlit-ytdlp-downloader-app",
    live: "https://ytdlp-app-sahaj33.streamlit.app/",
    experiment: true,
    featured: false,
  },
];

function TiltCard({ children, className, padding = "p-8" }: { children: React.ReactNode, className?: string, padding?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const mouseXSpring = useSpring(x, { stiffness: 300, damping: 30 });
  const mouseYSpring = useSpring(y, { stiffness: 300, damping: 30 });
  const rotateX = useMotionTemplate`${mouseYSpring}deg`;
  const rotateY = useMotionTemplate`${mouseXSpring}deg`;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    x.set(xPct * 6); // Max rotation angle
    y.set(yPct * -6);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      style={{ perspective: 1200 }}
      className={className}
    >
      <motion.div
        ref={ref}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{ rotateX, rotateY }}
        whileHover={{ scale: 1.02 }}
        transition={{ type: "spring", stiffness: 400, damping: 30 }}
        className="h-full w-full bg-[var(--card-bg)] text-[var(--foreground)] brutal-border brutal-shadow-hover relative group"
      >
        <div className={`h-full w-full relative z-10 ${padding}`}>
          {children}
        </div>
      </motion.div>
    </motion.div>
  );
}

export function SelectedWork() {
  const featuredProjects = projects.filter((p) => p.featured);
  const coreProjects = projects.filter((p) => !p.featured && !p.experiment);
  const experimentalProjects = projects.filter((p) => !p.featured && p.experiment);

  return (
    <section id="work" className="py-32 px-6 bg-[var(--background)] text-[var(--foreground)] relative overflow-hidden">
      {/* Decorative Glow */}

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Section Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="max-w-2xl mb-20"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 brutal-border mb-6 bg-[var(--card-bg)]">
            <span className="text-xs uppercase tracking-wider text-[var(--foreground-muted)] font-medium">
              Selected Work
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl font-medium tracking-tight text-[var(--foreground)] mb-6">
            Projects we&apos;re
            <br />
            <span className="text-[var(--foreground)]">proud of.</span>
          </h2>
          <p className="text-lg text-[var(--foreground-muted)]">
            A curated selection of systems we&apos;ve designed and shipped. Each project solved a real problem.
          </p>
        </motion.div>

        {/* Featured Projects */}
        <div className="space-y-8 mb-24">
          {featuredProjects.map((project, index) => (
            <TiltCard key={index} padding="p-8 md:p-10">
              <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-8">
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-3 mb-6">
                    <h3 className="text-3xl font-medium text-[var(--foreground)] tracking-tight">
                      {project.title}
                    </h3>
                    <div className="flex items-center gap-2">
                      <span className="px-3 py-1 text-xs bg-[var(--foreground)] text-[var(--background)] font-medium uppercase tracking-wider">
                        {project.type.replace("-", " ")}
                      </span>
                      <span className="px-3 py-1 text-xs bg-[var(--card-bg)] text-[var(--foreground)] brutal-border font-medium">
                        Featured
                      </span>
                    </div>
                  </div>
                  <p className="text-xl text-[var(--foreground-muted)] mb-6 leading-relaxed">
                    {project.description}
                  </p>
                  <div className="p-4 bg-[var(--card-bg)] brutal-border mb-8">
                    <p className="text-[var(--foreground-subtle)] text-sm mb-2 uppercase tracking-wide font-medium">The Problem</p>
                    <p className="text-[var(--foreground)]">{project.problem}</p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((tech, i) => (
                      <span
                        key={i}
                        className="px-4 py-1.5 text-sm bg-[var(--card-bg)] text-[var(--foreground)] brutal-border brutal-shadow"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="flex items-center gap-4 shrink-0 mt-6 lg:mt-0">
                  {"live" in project && project.live && (
                    <motion.a
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-6 py-3 bg-[var(--foreground)] text-[var(--background)] font-medium brutal-shadow-hover transition-all"
                    >
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                      </svg>
                      {project.type === "website" || project.title === "PocketMC" ? "Visit Website" : "Live Demo"}
                    </motion.a>
                  )}
                  {"github" in project && project.github && (
                    <motion.a
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-6 py-3 bg-[var(--card-bg)] text-[var(--foreground)] font-medium brutal-border brutal-shadow-hover transition-all"
                    >
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                        <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
                      </svg>
                      GitHub
                    </motion.a>
                  )}
                </div>
              </div>
            </TiltCard>
          ))}
        </div>

        {/* Other Core Projects */}
        <div className="mb-24">
          <motion.h3 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-2xl font-medium tracking-tight text-[var(--foreground)] mb-8 flex items-center gap-3"
          >
            More Systems
            <div className="h-[1px] flex-1 bg-[var(--border)]" />
          </motion.h3>
          <div className="grid md:grid-cols-2 gap-6">
            {coreProjects.map((project, index) => (
              <TiltCard key={index} padding="p-6">
                <div className="flex flex-col h-full justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="text-xl font-medium text-[var(--foreground)]">
                        {project.title}
                      </h3>
                      <span className="px-2 py-0.5 text-[10px] bg-[var(--foreground)] text-[var(--background)] font-medium uppercase tracking-wider">
                        {project.type.replace("-", " ")}
                      </span>
                    </div>
                    <p className="text-[var(--foreground-muted)] mb-6 leading-relaxed">
                      {project.description}
                    </p>
                  </div>
                  <div>
                    <div className="flex flex-wrap gap-2 mb-6">
                      {project.tech.slice(0, 3).map((tech, i) => (
                        <span
                          key={i}
                          className="px-3 py-1 text-xs bg-[var(--card-bg)] text-[var(--foreground)] brutal-border"
                        >
                          {tech}
                        </span>
                      ))}
                      {project.tech.length > 3 && (
                        <span className="px-3 py-1 text-xs bg-[var(--card-bg)] text-[var(--foreground)] brutal-border">
                          +{project.tech.length - 3}
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-6">
                      {"live" in project && project.live && (
                        <a
                          href={project.live}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--foreground)] hover:text-[var(--accent)] transition-colors"
                        >
                          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                          </svg>
                          {project.type === "website" ? "Website" : "Live Demo"}
                        </a>
                      )}
                      {"github" in project && project.github && (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--foreground-muted)] hover:text-[var(--foreground)] transition-colors"
                        >
                          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                            <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
                          </svg>
                          GitHub
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </TiltCard>
            ))}
          </div>
        </div>

        {/* Experiments & Open Source */}
        {experimentalProjects.length > 0 && (
          <div>
            <motion.h3 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-2xl font-medium tracking-tight text-[var(--foreground)] mb-8 flex items-center gap-3"
            >
              Experiments & Open Source
              <div className="h-[1px] flex-1 bg-[var(--border)]" />
            </motion.h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {experimentalProjects.map((project, index) => (
                <TiltCard key={index} padding="p-6">
                  <div className="flex flex-col h-full justify-between">
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="text-lg font-medium text-[var(--foreground)]">
                          {project.title}
                        </h3>
                        <span className="px-2 py-0.5 text-[9px] bg-[var(--foreground)] text-[var(--background)] font-medium uppercase tracking-wider">
                          {project.type.replace("-", " ")}
                        </span>
                      </div>
                      <p className="text-sm text-[var(--foreground-muted)] mb-6 leading-relaxed">
                        {project.description}
                      </p>
                    </div>
                    <div className="flex items-center gap-4">
                      {"live" in project && project.live && (
                        <a
                          href={project.live}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-medium text-[var(--foreground)] hover:text-[var(--accent)] transition-colors"
                        >
                          <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                          </svg>
                          {project.type === "website" ? "Website" : "Live"}
                        </a>
                      )}
                      {"github" in project && project.github && (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--foreground-muted)] hover:text-[var(--foreground)] transition-colors"
                        >
                          <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
                            <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
                          </svg>
                          GitHub
                        </a>
                      )}
                    </div>
                  </div>
                </TiltCard>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

