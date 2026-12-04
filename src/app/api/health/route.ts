import { NextResponse } from "next/server";
import { SITE_CONFIG } from "@/lib/site";

export async function GET() {
  return NextResponse.json({
    ok: true,
    service: "ds-labs-portfolio",
    siteUrl: SITE_CONFIG.url,
    timestamp: new Date().toISOString(),
    features: {
      githubTokenConfigured: Boolean(process.env.GITHUB_TOKEN?.trim()),
      contactConfigured: Boolean(process.env.WEB3FORMS_ACCESS_KEY?.trim()),
      revalidateConfigured: Boolean(process.env.REVALIDATE_SECRET?.trim()),
    },
  });
}
