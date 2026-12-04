export const SITE_CONFIG = {
  name: "DS Labs",
  shortName: "DS",
  tagline: "Selective Digital Studio",
  headline: "We build software that works.",
  description:
    "DS Labs is a selective digital studio specializing in AI systems, native desktop software, high-performance web applications, and backend infrastructure.",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://ds-labs.vercel.app").replace(/\/+$/, ""),
  email: "contactdslabs@gmail.com",
  location: "Surat, Gujarat, India",
  availabilityLabel: "Open for select Q1 builds",
  githubOrgUrl: "https://github.com/DS-Labs-33",
  organizations: [
    {
      name: "DS Labs",
      handle: "DS-Labs-33",
      role: "Digital Product Studio",
      url: "https://github.com/DS-Labs-33",
      description: "Client systems, AI pipelines, and production web engineering.",
    },
    {
      name: "PocketMC",
      handle: "PocketMC",
      role: "Desktop & Infra Ecosystem",
      url: "https://github.com/PocketMC",
      description: "Local-first Windows, Linux, and macOS server management software.",
    },
    {
      name: "Forked.Win",
      handle: "Forked-Win",
      role: "Open-Source Collective",
      url: "https://forked.win/",
      description: "Fixing bugs, docs, and UX in upstream open-source projects.",
    },
  ],
} as const;
