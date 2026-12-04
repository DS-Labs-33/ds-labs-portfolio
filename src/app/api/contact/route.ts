import { NextResponse } from "next/server";
import {
  SlidingWindowRateLimiter,
  validateContactPayload,
} from "@/lib/contact-validation";

const contactLimiter = new SlidingWindowRateLimiter(5, 10 * 60_000);

function getClientIp(req: Request): string {
  const forwardedFor = req.headers.get("x-forwarded-for");
  if (forwardedFor) {
    const first = forwardedFor.split(",")[0]?.trim();
    if (first) return first;
  }
  const realIp = req.headers.get("x-real-ip")?.trim();
  return realIp || "unknown";
}

export async function POST(req: Request) {
  try {
    const ip = getClientIp(req);
    const rateCheck = contactLimiter.check(ip);
    if (!rateCheck.allowed) {
      return NextResponse.json(
        {
          error: `Too many requests. Please try again in ${rateCheck.retryAfterSeconds} seconds.`,
        },
        {
          status: 429,
          headers: { "Retry-After": String(rateCheck.retryAfterSeconds) },
        }
      );
    }

    let rawBody: unknown;
    try {
      rawBody = await req.json();
    } catch {
      return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
    }

    const validation = validateContactPayload(rawBody);
    if (!validation.ok) {
      return NextResponse.json({ error: validation.error }, { status: 400 });
    }

    // Silently accept honeypot-triggered spam without calling upstream Web3Forms
    if (validation.data.isSpam) {
      return NextResponse.json({ success: true });
    }

    const accessKey = process.env.WEB3FORMS_ACCESS_KEY?.trim();
    if (!accessKey) {
      return NextResponse.json(
        {
          error:
            "Contact form delivery is not configured on this server. Please email contactdslabs@gmail.com directly.",
        },
        { status: 503 }
      );
    }

    const { name, email, message, projectType } = validation.data;

    const upstreamRes = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        access_key: accessKey,
        name,
        email,
        message: `[Scope: ${projectType}]\n\n${message}`,
        subject: `[DS Labs Inquiry - ${projectType}] from ${name}`,
        from_name: "DS Labs Portfolio",
      }),
      signal: AbortSignal.timeout(6000),
    });

    if (upstreamRes.ok) {
      return NextResponse.json({ success: true });
    }

    const errorBody = (await upstreamRes.json().catch(() => null)) as
      | { message?: string }
      | null;
    return NextResponse.json(
      {
        error:
          errorBody?.message ||
          "Unable to deliver inquiry right now. Please email us directly.",
      },
      { status: 502 }
    );
  } catch (error) {
    console.error("Contact route error:", error);
    return NextResponse.json(
      { error: "Internal server error." },
      { status: 500 }
    );
  }
}
