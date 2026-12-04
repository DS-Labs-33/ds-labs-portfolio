import type { Metadata } from "next";
import { About } from "@/components/About";
import { getStudioLiveData } from "@/lib/github";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "About & Team",
  description:
    "Meet DS Labs founders Sahaj Italiya and Divy Viradiya, live GitHub metrics, and our open-source ecosystems PocketMC and Forked.Win.",
  alternates: {
    canonical: "/about",
  },
};

export default async function AboutPage() {
  const liveData = await getStudioLiveData();

  return (
    <main className="pt-24 min-h-screen">
      <About founders={liveData.founders} />
    </main>
  );
}
