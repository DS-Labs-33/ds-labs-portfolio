import type { Metadata } from "next";
import { LivePulse } from "@/components/LivePulse";
import { SelectedWork } from "@/components/SelectedWork";
import { getStudioLiveData } from "@/lib/github";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Selected Work",
  description:
    "Explore flagship desktop software, AI RAG pipelines, full-stack web apps, mobile tools, and open-source systems built by DS Labs.",
  alternates: {
    canonical: "/work",
  },
};

export default async function WorkPage() {
  const liveData = await getStudioLiveData();

  return (
    <main className="pt-24 min-h-screen">
      <LivePulse liveData={liveData} />
      <SelectedWork
        projects={liveData.projects}
        mode="full"
        referenceTimestamp={liveData.aggregate.syncedAt}
      />
    </main>
  );
}
