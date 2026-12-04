import type { Metadata } from "next";
import { FAQ } from "@/components/FAQ";

export const metadata: Metadata = {
  title: "FAQ",
  description:
    "Answers to common questions about DS Labs capabilities, technologies, timelines, local-first software, and post-launch support.",
  alternates: {
    canonical: "/faq",
  },
};

export default function FAQPage() {
  return (
    <main className="pt-24 min-h-screen">
      <FAQ />
    </main>
  );
}
