import type { Metadata } from "next";
import { Contact } from "@/components/Contact";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Start a project with DS Labs. Direct collaboration with our engineering founders in 24 to 48 hours.",
  alternates: {
    canonical: "/contact",
  },
};

export default function ContactPage() {
  return (
    <main className="pt-20 min-h-screen">
      <Contact />
    </main>
  );
}
