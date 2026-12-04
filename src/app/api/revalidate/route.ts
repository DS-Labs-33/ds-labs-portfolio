import { NextResponse } from "next/server";
import { revalidateTag } from "next/cache";

function extractSecret(req: Request): string {
  const auth = req.headers.get("authorization");
  if (auth?.toLowerCase().startsWith("bearer ")) {
    return auth.slice(7).trim();
  }
  return req.headers.get("x-revalidate-secret")?.trim() || "";
}

export async function POST(req: Request) {
  const expected = process.env.REVALIDATE_SECRET?.trim();
  if (!expected) {
    return NextResponse.json(
      { error: "Revalidation endpoint is not configured." },
      { status: 503 }
    );
  }

  const provided = extractSecret(req);
  if (!provided || provided !== expected) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  revalidateTag("github-live", "max");
  return NextResponse.json({
    revalidated: true,
    tag: "github-live",
    timestamp: new Date().toISOString(),
  });
}
