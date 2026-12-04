export type ProjectCategory =
  | "ai-system"
  | "desktop-app"
  | "web-app"
  | "website"
  | "mobile-app"
  | "cli-tool"
  | "discord-bot";

export type ProjectFilterGroup =
  | "all"
  | "desktop"
  | "ai-web"
  | "websites"
  | "mobile"
  | "tools";

export type ProjectTier = "featured" | "core" | "experiment";

export interface ReleaseSnapshot {
  tag: string;
  name: string;
  url: string;
  publishedAt: string;
}

export interface RepoFallbackStats {
  stars: number;
  forks: number;
  language: string | null;
  pushedAt: string;
  latestRelease?: ReleaseSnapshot;
}

export interface CuratedProject {
  slug: string;
  title: string;
  category: ProjectCategory;
  tier: ProjectTier;
  badge?: string;
  description: string;
  problem?: string;
  outcome?: string;
  tech: string[];
  repo: string;
  secondaryRepos?: string[];
  githubUrl: string;
  liveUrl?: string;
  fallback: RepoFallbackStats;
}

export interface EnrichedProject extends CuratedProject {
  stars: number;
  forks: number;
  language: string | null;
  pushedAt: string;
  latestRelease?: ReleaseSnapshot;
  isLiveMetric: boolean;
}

export interface FounderConfig {
  id: "sahaj" | "divy";
  username: string;
  name: string;
  role: string;
  focus: string;
  strength: string;
  github: string;
  website?: string;
  linktree?: string;
  linkedin?: string;
  fallbackStats: {
    followers: number;
    publicRepos: number;
    avatarUrl: string;
    location: string;
    bio: string;
    hireable: boolean;
  };
}

export interface ServiceOffering {
  title: string;
  description: string;
  stackHighlights: string[];
  iconKey: "ai" | "desktop" | "web" | "storefront" | "backend";
}

export interface FAQItem {
  question: string;
  answer: string;
}

export const GITHUB_TRACKED_USERS = ["sizwinz", "divyviradiya2"] as const;
export const GITHUB_TRACKED_ORGS = ["DS-Labs-33", "PocketMC", "Forked-Win"] as const;

export const SECONDARY_REPO_FALLBACKS: Record<string, RepoFallbackStats> = {
  "pocketmc/pocket-mc-linux-mac": {
    stars: 5,
    forks: 0,
    language: "C#",
    pushedAt: "2026-11-26T12:04:17Z",
    latestRelease: {
      tag: "v1.0.4.0",
      name: "PocketMC v1.0.4.0",
      url: "https://github.com/PocketMC/pocket-mc-linux-mac/releases/tag/v1.0.4.0",
      publishedAt: "2026-11-26T12:04:17Z",
    },
  },
  "pocketmc/pocket-mc-telemetry": {
    stars: 2,
    forks: 0,
    language: "TypeScript",
    pushedAt: "2026-11-21T13:14:06Z",
  },
};

export const OWNER_BASELINE_TOTALS: Record<
  string,
  { stars: number; repos: number }
> = {
  sizwinz: { stars: 95, repos: 24 },
  divyviradiya2: { stars: 119, repos: 8 },
  "ds-labs-33": { stars: 1, repos: 5 },
  pocketmc: { stars: 61, repos: 9 },
  "forked-win": { stars: 2, repos: 2 },
};

export const PROJECT_FILTER_LABELS: Record<ProjectFilterGroup, string> = {
  all: "All Systems",
  desktop: "Desktop & Native",
  "ai-web": "AI & Web Apps",
  websites: "Websites",
  mobile: "Mobile",
  tools: "CLI & Bots",
};

export function mapCategoryToFilterGroup(category: ProjectCategory): ProjectFilterGroup {
  switch (category) {
    case "desktop-app":
      return "desktop";
    case "ai-system":
    case "web-app":
      return "ai-web";
    case "website":
      return "websites";
    case "mobile-app":
      return "mobile";
    case "cli-tool":
    case "discord-bot":
      return "tools";
  }
}

export const CURATED_PROJECTS: CuratedProject[] = [
  {
    slug: "pocketmc",
    title: "PocketMC",
    category: "desktop-app",
    tier: "featured",
    badge: "Cross-Platform",
    description:
      "Windows, Linux, and macOS desktop suite to locally host, manage, monitor, back up, and share Minecraft Java, Bedrock, and PocketMine servers without terminal complexity.",
    problem:
      "Hosting Minecraft servers locally required fragmented CLI commands, manual Java/PHP runtime management, router port-forwarding, and error-prone backup steps.",
    outcome:
      "Built native WPF (.NET 8) for Windows and Avalonia UI (.NET 8) for Linux & macOS with Adoptium Java 8-25 provisioning, Playit.gg/Cloudflare tunnels, multi-cloud backups, Modrinth/CurseForge marketplace, live telemetry, and a remote web dashboard.",
    tech: ["C#", ".NET 8", "WPF", "Avalonia UI", "Playit.gg", "Cloudflare"],
    repo: "PocketMC/pocket-mc-windows",
    secondaryRepos: ["PocketMC/pocket-mc-linux-mac", "PocketMC/pocket-mc-telemetry"],
    githubUrl: "https://github.com/PocketMC/pocket-mc-windows",
    liveUrl: "https://pocketmc.github.io/pocket-mc-website/",
    fallback: {
      stars: 48,
      forks: 4,
      language: "C#",
      pushedAt: "2026-12-02T17:44:41Z",
      latestRelease: {
        tag: "v1.9.10",
        name: "PocketMC v1.9.10",
        url: "https://github.com/PocketMC/pocket-mc-windows/releases/tag/v1.9.10",
        publishedAt: "2026-09-30T10:57:16Z",
      },
    },
  },
  {
    slug: "ethertransfer",
    title: "EtherTransfer",
    category: "desktop-app",
    tier: "featured",
    badge: "10Gbps Direct",
    description:
      "High-performance native cross-platform desktop application to transfer massive folder hierarchies between PCs over direct Ethernet cable at 1Gbps to 10Gbps link speeds without a router or DHCP.",
    problem:
      "Transferring gigabytes of project folders over Wi-Fi or USB drives was slow and required manual network shares or external router hardware.",
    outcome:
      "Engineered a zero-config desktop client with UDP peer auto-discovery and an optimized streaming TCP socket protocol that saturates 10Gbps Ethernet links with path sanitization and cross-platform builds.",
    tech: [".NET 10", "C#", "Avalonia UI", "TCP/UDP Sockets", "Windows", "Linux"],
    repo: "divyviradiya2/ethertransfer",
    githubUrl: "https://github.com/divyviradiya2/ethertransfer",
    liveUrl: "https://divyviradiya2.github.io/ethertransfer/",
    fallback: {
      stars: 100,
      forks: 2,
      language: "C#",
      pushedAt: "2026-08-24T14:40:27Z",
      latestRelease: {
        tag: "v0.3.0",
        name: "EtherTransfer v0.3.0",
        url: "https://github.com/divyviradiya2/ethertransfer/releases/tag/v0.3.0",
        publishedAt: "2026-08-24T14:40:27Z",
      },
    },
  },
  {
    slug: "folderpainter",
    title: "FolderPainter",
    category: "desktop-app",
    tier: "featured",
    badge: "Tauri 2 · Rust",
    description:
      "Open-source Windows folder icon customization desktop studio built with Tauri 2, Rust, and React 19 with native Win32 shell integration and zero background services.",
    problem:
      "Customizing and organizing dense project directories on Windows relied on paid proprietary utilities or manual hidden desktop.ini configuration.",
    outcome:
      "Shipped a fast, MIT-licensed desktop studio combining a Rust Win32 backend (SetFileAttributesW, SHChangeNotify) with an instant visual icon picker and clean uninstaller.",
    tech: ["Tauri 2", "Rust", "React 19", "TypeScript", "Tailwind CSS", "Win32 API"],
    repo: "sizwinz/FolderPainter",
    githubUrl: "https://github.com/sizwinz/FolderPainter",
    fallback: {
      stars: 8,
      forks: 0,
      language: "TypeScript",
      pushedAt: "2026-11-25T09:21:42Z",
      latestRelease: {
        tag: "v0.2.4",
        name: "FolderPainter v0.2.4",
        url: "https://github.com/sizwinz/FolderPainter/releases/tag/v0.2.4",
        publishedAt: "2026-11-25T09:25:48Z",
      },
    },
  },
  {
    slug: "campus-assistant",
    title: "Campus Assistant",
    category: "ai-system",
    tier: "featured",
    badge: "Hackathon Winner",
    description:
      "Language-agnostic, multilingual RAG AI assistant for educational institutions answering student queries in 7+ Indian languages with PDF/DOCX ingestion and admin analytics.",
    problem:
      "Campus administration offices get overwhelmed answering hundreds of repetitive inquiries from students more comfortable communicating in regional languages.",
    outcome:
      "Engineered an award-winning RAG pipeline (TechSprint GDGOC EdTech Track Winner) with Google Gemini, ChromaDB, FastAPI, Next.js, human escalation routing, and zero-cost regional translation.",
    tech: ["Python", "FastAPI", "Next.js", "Google Gemini", "ChromaDB", "LangChain", "Docker"],
    repo: "DS-Labs-33/Campus-Assistant",
    githubUrl: "https://github.com/DS-Labs-33/Campus-Assistant",
    fallback: {
      stars: 0,
      forks: 0,
      language: "Python",
      pushedAt: "2026-08-24T12:56:07Z",
    },
  },
  {
    slug: "blue-can-coffee",
    title: "Blue Can Coffee",
    category: "website",
    tier: "featured",
    badge: "Client Launch",
    description:
      "Mobile-first digital storefront and brand experience for Surat's specialty coffee roaster featuring filterable menu browsing and hyper-local SEO.",
    problem:
      "A specialty coffee brand needed an online presence mirroring its physical ambiance, with fast menu exploration, social proof, and delivery funnels.",
    outcome:
      "Delivered a responsive React 18 and TypeScript web experience with Framer Motion interactions, smart menu filtering, Zomato/Swiggy integration, and JSON-LD local business schema.",
    tech: ["React 18", "TypeScript", "Vite", "Tailwind CSS", "Framer Motion", "Shadcn/UI"],
    repo: "DS-Labs-33/Blue-Can-Coffee",
    githubUrl: "https://github.com/DS-Labs-33/Blue-Can-Coffee",
    liveUrl: "https://bluecancoffee.vercel.app/",
    fallback: {
      stars: 0,
      forks: 0,
      language: "TypeScript",
      pushedAt: "2026-07-03T08:58:37Z",
    },
  },
  {
    slug: "studysage",
    title: "StudySage",
    category: "ai-system",
    tier: "featured",
    badge: "Offline AI",
    description:
      "Privacy-first offline AI study assistant with on-device note summarization, OpenCV OCR for handwritten text, MCQ generation, and executive PDF export.",
    problem:
      "Students and researchers needed reliable AI document summarization and quiz generation without sending sensitive notes to third-party cloud APIs.",
    outcome:
      "Built a local-first application spanning 5 interfaces (React SPA, Streamlit, Desktop GUI, Telegram, CLI) powered by on-device Seq2Seq models and OpenCV preprocessing.",
    tech: ["Python", "Transformers", "FastAPI", "OpenCV OCR", "PyTorch", "React"],
    repo: "sizwinz/StudySage-Offline-Online-AI-Note-Assistant",
    githubUrl: "https://github.com/sizwinz/StudySage-Offline-Online-AI-Note-Assistant",
    liveUrl: "https://studysage-sahaj33.streamlit.app/",
    fallback: {
      stars: 12,
      forks: 1,
      language: "Python",
      pushedAt: "2026-07-05T11:52:17Z",
    },
  },
  {
    slug: "soundshift",
    title: "SoundShift",
    category: "desktop-app",
    tier: "core",
    description:
      "Local-first desktop playlist migration tool between Spotify and YouTube Music with inspectable track matching, durable transfers, SQLite WAL state, and safe rollback.",
    tech: ["Tauri v2", "Rust", "React 19", "TypeScript", "SQLite (WAL)"],
    repo: "sizwinz/SoundShift",
    githubUrl: "https://github.com/sizwinz/SoundShift",
    fallback: {
      stars: 3,
      forks: 0,
      language: "Rust",
      pushedAt: "2026-11-28T09:35:56Z",
      latestRelease: {
        tag: "v0.10.0",
        name: "SoundShift v0.10.0",
        url: "https://github.com/sizwinz/SoundShift/releases/tag/v0.10.0",
        publishedAt: "2026-11-27T11:13:18Z",
      },
    },
  },
  {
    slug: "watchmark",
    title: "WatchMark",
    category: "mobile-app",
    tier: "core",
    description:
      "Local-first, privacy-centric movie and series tracker for Android and Desktop with minute-level timestamp progress, watch session logs, and Google Drive sync.",
    tech: ["Flutter", "Dart", "Drift", "SQLite", "Riverpod", "TMDB API"],
    repo: "sizwinz/WatchMark",
    githubUrl: "https://github.com/sizwinz/WatchMark",
    fallback: {
      stars: 3,
      forks: 0,
      language: "Dart",
      pushedAt: "2026-09-05T18:10:25Z",
    },
  },
  {
    slug: "schemesetu",
    title: "SchemeSetu",
    category: "ai-system",
    tier: "core",
    description:
      "AI-driven concessional credit scheme matching and channel finance routing platform built for MoSJE / NSFDC workflows with 65 automated Vitest checks.",
    tech: ["Next.js 15", "React 19", "TypeScript", "Tailwind CSS", "Vitest"],
    repo: "sizwinz/SchemeSetu",
    githubUrl: "https://github.com/sizwinz/SchemeSetu",
    liveUrl: "https://scheme-setu-techbizz.vercel.app/",
    fallback: {
      stars: 2,
      forks: 0,
      language: "TypeScript",
      pushedAt: "2026-09-15T14:16:31Z",
    },
  },
  {
    slug: "ecospot",
    title: "EcoSpot",
    category: "ai-system",
    tier: "core",
    description:
      "Industrial decarbonization, emission leak-point detection, and circularity platform for Indian SMEs transforming utility manifests into Scope 1-3 digital twins (HackOut'26).",
    tech: ["FastAPI", "React 19", "TypeScript", "Tailwind CSS", "Python"],
    repo: "sizwinz/EcoSpot",
    githubUrl: "https://github.com/sizwinz/EcoSpot",
    liveUrl: "https://ecospot-web.onrender.com",
    fallback: {
      stars: 1,
      forks: 0,
      language: "TypeScript",
      pushedAt: "2026-09-12T18:13:28Z",
    },
  },
  {
    slug: "photo-fix",
    title: "Photo Fix",
    category: "desktop-app",
    tier: "core",
    description:
      "Ultra-lightweight native Windows photo sorting utility in Rust with Rayon multi-core EXIF parsing and Win32 GUI running under 15 MB RAM.",
    tech: ["Rust", "Win32 GUI", "Rayon", "EXIF Parsing", "Multi-Threading"],
    repo: "divyviradiya2/photo-fix",
    githubUrl: "https://github.com/divyviradiya2/photo-fix",
    fallback: {
      stars: 9,
      forks: 0,
      language: "Rust",
      pushedAt: "2026-08-23T07:54:58Z",
    },
  },
  {
    slug: "docuverify",
    title: "DocuVerify",
    category: "mobile-app",
    tier: "core",
    description:
      "Offline-first Android document assistant combining on-device ML Kit OCR and Google Gemini analysis for physical mail, receipts, and bills.",
    tech: ["Kotlin", "Jetpack Compose", "Google Gemini", "ML Kit OCR", "Room DB"],
    repo: "divyviradiya2/DocuVerify",
    githubUrl: "https://github.com/divyviradiya2/DocuVerify",
    fallback: {
      stars: 2,
      forks: 0,
      language: "Kotlin",
      pushedAt: "2026-05-16T09:21:41Z",
    },
  },
  {
    slug: "enso-coffee",
    title: "Enso Coffee",
    category: "website",
    tier: "core",
    description:
      "Atmospheric digital presence for Katargam's specialty coffee house featuring interactive menu browsing, motion reveals, and Local SEO schema.",
    tech: ["React 18", "TypeScript", "Vite", "Tailwind CSS", "Shadcn/UI"],
    repo: "DS-Labs-33/enso-coffee",
    githubUrl: "https://github.com/DS-Labs-33/enso-coffee",
    liveUrl: "https://ensocoffee.vercel.app/",
    fallback: {
      stars: 0,
      forks: 0,
      language: "TypeScript",
      pushedAt: "2026-07-03T08:58:44Z",
    },
  },
  {
    slug: "gitfetch",
    title: "GitFetch",
    category: "web-app",
    tier: "core",
    description:
      "Developer profile intelligence platform turning GitHub repositories into visual analytics dashboards, structured Markdown exports, and LLM-ready context.",
    tech: ["TypeScript", "React 19", "Vite", "Tailwind CSS", "GitHub API"],
    repo: "sizwinz/GitFetch",
    githubUrl: "https://github.com/sizwinz/GitFetch",
    liveUrl: "https://gitfetch-sahaj33.vercel.app/",
    fallback: {
      stars: 2,
      forks: 0,
      language: "TypeScript",
      pushedAt: "2026-08-23T07:34:44Z",
    },
  },
  {
    slug: "msm",
    title: "MSM",
    category: "cli-tool",
    tier: "core",
    description:
      "Terminal-native Minecraft server management suite for Termux and Linux with WAL-mode SQLite telemetry, watchdog crash recovery, and Zip-Slip defense.",
    tech: ["Python 3.10+", "SQLite (WAL)", "screen", "psutil", "Playit.gg", "ngrok"],
    repo: "sizwinz/MSM-minecraft-server-manager-termux",
    githubUrl: "https://github.com/sizwinz/MSM-minecraft-server-manager-termux",
    fallback: {
      stars: 34,
      forks: 2,
      language: "Python",
      pushedAt: "2026-10-27T17:19:01Z",
    },
  },
  {
    slug: "skillwise",
    title: "SkillWise",
    category: "web-app",
    tier: "core",
    description:
      "AI career transition intelligence engine analyzing resumes to detect skill gaps and generate interactive 6-month learning roadmaps with Plotly timelines.",
    tech: ["Python", "Streamlit", "Google Gemini", "Plotly", "PyMuPDF"],
    repo: "sizwinz/SkillWise",
    githubUrl: "https://github.com/sizwinz/SkillWise",
    liveUrl: "https://skillwise-sahaj33.streamlit.app/",
    fallback: {
      stars: 7,
      forks: 0,
      language: "Python",
      pushedAt: "2026-10-20T09:21:10Z",
    },
  },
  {
    slug: "forked-win",
    title: "Forked.Win",
    category: "website",
    tier: "experiment",
    description:
      "Open-source engineering collective picking up stalled issues in external repositories, writing clean patches and docs, and upstreaming merge-ready pull requests.",
    tech: ["Open Source", "HTML5", "CSS3", "SVG Animation", "Git Workflows"],
    repo: "Forked-Win/Website",
    githubUrl: "https://github.com/Forked-Win/Website",
    liveUrl: "https://forked.win/",
    fallback: {
      stars: 2,
      forks: 0,
      language: "CSS",
      pushedAt: "2026-10-14T22:50:11Z",
    },
  },
  {
    slug: "releasewave",
    title: "ReleaseWave",
    category: "cli-tool",
    tier: "experiment",
    description:
      "Agentic changelog generator that reads real git diffs and synthesizes developer, user, and social release notes in a single CLI command.",
    tech: ["Python", "PyPI", "AI/LLMs", "Git Engine"],
    repo: "sizwinz/releasewave",
    githubUrl: "https://github.com/sizwinz/releasewave",
    fallback: {
      stars: 1,
      forks: 0,
      language: "Python",
      pushedAt: "2026-11-01T11:15:34Z",
    },
  },
  {
    slug: "serverpulse",
    title: "ServerPulse",
    category: "discord-bot",
    tier: "experiment",
    description:
      "Real-time Discord analytics bot with AI-generated Pulse reports, raid anomaly detection, and Redis-cached engagement leaderboards.",
    tech: ["Python", "discord.py", "MongoDB", "Redis", "Docker"],
    repo: "sizwinz/ServerPulse",
    githubUrl: "https://github.com/sizwinz/ServerPulse",
    fallback: {
      stars: 3,
      forks: 0,
      language: "Python",
      pushedAt: "2026-10-31T07:42:30Z",
    },
  },
  {
    slug: "saas-inspector",
    title: "SaaS Inspector",
    category: "web-app",
    tier: "experiment",
    description:
      "Evidence-backed micro-SaaS idea validation engine running 10 market scanners across search volume, competitor gaps, and sentiment.",
    tech: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "Redis"],
    repo: "sizwinz/SaaS-Inspector",
    githubUrl: "https://github.com/sizwinz/SaaS-Inspector",
    fallback: {
      stars: 1,
      forks: 0,
      language: "TypeScript",
      pushedAt: "2026-07-03T08:35:16Z",
    },
  },
  {
    slug: "ytdlp-downloader",
    title: "YT-DLP Downloader",
    category: "web-app",
    tier: "experiment",
    description:
      "Streamlit web tool for high-speed video and audio stream extraction with format selection, batch queues, and metadata embedding.",
    tech: ["Python", "Streamlit", "yt-dlp", "FFmpeg"],
    repo: "sizwinz/Streamlit-ytdlp-downloader-app",
    githubUrl: "https://github.com/sizwinz/Streamlit-ytdlp-downloader-app",
    liveUrl: "https://ytdlp-app-sahaj33.streamlit.app/",
    fallback: {
      stars: 1,
      forks: 0,
      language: "Python",
      pushedAt: "2026-07-03T08:35:21Z",
    },
  },
];

export const FOUNDERS: FounderConfig[] = [
  {
    id: "sahaj",
    username: "sizwinz",
    name: "Sahaj Italiya",
    role: "Co-Founder · AI, Web & Desktop Lead",
    focus:
      "AI systems (RAG & multi-modal), Python/FastAPI backends, Next.js 16 & React 19 apps, Tauri 2 + Rust desktop tools, and Flutter cross-platform software.",
    strength:
      "Architecting and shipping complex, local-first and cloud-backed products end-to-end from initial spec to public release.",
    github: "https://github.com/sizwinz",
    website: "https://sahaj33.me",
    linktree: "https://linktr.ee/sahaj33",
    linkedin: "https://www.linkedin.com/in/sahajitaliya33/",
    fallbackStats: {
      followers: 15,
      publicRepos: 32,
      avatarUrl: "https://avatars.githubusercontent.com/u/211491959?v=4",
      location: "Gujarat, India",
      bio: "~ ∞",
      hireable: true,
    },
  },
  {
    id: "divy",
    username: "divyviradiya2",
    name: "Divy Viradiya",
    role: "Co-Founder · Systems, Native & Mobile Lead",
    focus:
      "High-performance native desktop software (.NET 10 / Avalonia UI, C#, Rust Win32 & GPUI), 10Gbps Ethernet socket protocols, Kotlin Android, and React Native Expo.",
    strength:
      "Engineering ultra-fast native utilities, custom hardware/socket protocols, and zero-overhead system software built for real workloads.",
    github: "https://github.com/divyviradiya2",
    website: "https://divyviradiya2.github.io/ethertransfer/",
    linktree: "https://linktr.ee/divyviradiya",
    fallbackStats: {
      followers: 9,
      publicRepos: 12,
      avatarUrl: "https://avatars.githubusercontent.com/u/254536470?v=4",
      location: "Surat, Gujarat",
      bio: "Open Source Contributor!",
      hireable: false,
    },
  },
];

export const SERVICES: ServiceOffering[] = [
  {
    title: "AI Systems & RAG Pipelines",
    description:
      "Production conversational agents, Retrieval-Augmented Generation (RAG), on-device OCR, and multi-provider LLM integrations (Gemini, Claude, local Seq2Seq models) engineered for accuracy and predictable latency.",
    stackHighlights: ["FastAPI", "Gemini / Claude", "ChromaDB", "LangChain", "On-Device OCR"],
    iconKey: "ai",
  },
  {
    title: "Native Desktop & Systems Engineering",
    description:
      "Fast native desktop applications built with Tauri 2 + Rust, .NET 10 / Avalonia UI, WPF, and Rust Win32. Custom TCP/UDP socket protocols, process sandboxing, and zero-bloat installers.",
    stackHighlights: ["Tauri 2", "Rust", ".NET 10 / C#", "Avalonia UI", "Win32 / Sockets"],
    iconKey: "desktop",
  },
  {
    title: "Full-Stack Web & Mobile Apps",
    description:
      "Type-safe web applications with Next.js 16, React 19, and Tailwind CSS alongside cross-platform mobile apps in Flutter, Kotlin Jetpack Compose, and React Native Expo.",
    stackHighlights: ["Next.js 16", "React 19", "TypeScript", "Flutter", "React Native"],
    iconKey: "web",
  },
  {
    title: "Business Websites & Storefronts",
    description:
      "High-contrast, responsive brand websites and digital storefronts built for speed, accessible keyboard navigation, local SEO JSON-LD schemas, and clean conversion funnels.",
    stackHighlights: ["Responsive UI", "JSON-LD SEO", "Open Graph", "Motion", "Core Web Vitals"],
    iconKey: "storefront",
  },
  {
    title: "Backend APIs & Infrastructure",
    description:
      "Resilient API gateways, async workers, local-first SQLite WAL and PostgreSQL/MongoDB/Redis architectures, automated GitHub CI/CD pipelines, and containerized deployments.",
    stackHighlights: ["Python / FastAPI", "Express / Node", "PostgreSQL", "SQLite WAL", "Docker"],
    iconKey: "backend",
  },
];

export const FAQS: FAQItem[] = [
  {
    question: "What technologies do you specialize in?",
    answer:
      "We build across three core tracks: modern web and AI systems (Next.js 16, React 19, TypeScript, Python/FastAPI, RAG pipelines), native desktop software (Tauri 2, Rust, .NET 8/10, C#, Avalonia UI, WPF), and mobile applications (Flutter, Kotlin Jetpack Compose, React Native Expo).",
  },
  {
    question: "Do you work directly with clients or through account managers?",
    answer:
      "Directly with the engineers writing your code. Both co-founders handle architecture, UI implementation, backend infrastructure, and deployment so nothing gets lost in handoffs.",
  },
  {
    question: "How fast can you take a product from idea to launch?",
    answer:
      "Focused business websites and MVPs typically ship in 2 to 4 weeks, while full-stack AI platforms or native cross-platform desktop applications run 4 to 8+ weeks with weekly working builds and transparent milestones.",
  },
  {
    question: "Can you build offline-first or privacy-sensitive software?",
    answer:
      "Yes. Several of our flagship tools (EtherTransfer, FolderPainter, SoundShift, WatchMark, and StudySage) run completely local-first with zero telemetry, local SQLite WAL storage, or on-device ML/OCR.",
  },
  {
    question: "Do you provide post-launch support and maintenance?",
    answer:
      "Yes. We provide ongoing maintenance retainers, automated release/CI pipelines, monitoring, and iterative feature updates after launch.",
  },
];
