import type { Metadata } from "next";
import { Services } from "@/components/Services";
import { WhyDSLabs } from "@/components/WhyDSLabs";

export const metadata: Metadata = {
  title: "Services & Capabilities",
  description:
    "AI RAG pipelines, native desktop engineering (Tauri 2, Rust, .NET 10), full-stack Next.js web apps, mobile development, and backend systems.",
  alternates: {
    canonical: "/services",
  },
};

export default function ServicesPage() {
  return (
    <main className="pt-20 min-h-screen">
      <WhyDSLabs />
      <Services variant="full" />
    </main>
  );
}
