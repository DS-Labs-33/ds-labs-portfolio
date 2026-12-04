export const PROJECT_SCOPES = [
  "AI / RAG",
  "Web App",
  "Desktop / Systems",
  "Mobile App",
  "Other",
] as const;

export type ProjectScope = (typeof PROJECT_SCOPES)[number];

export interface RawContactInput {
  name?: unknown;
  email?: unknown;
  message?: unknown;
  projectType?: unknown;
  website?: unknown;
}

export interface ValidatedContactPayload {
  name: string;
  email: string;
  message: string;
  projectType: string;
  isSpam: boolean;
}

export type ContactValidationResult =
  | { ok: true; data: ValidatedContactPayload }
  | { ok: false; error: string };

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateContactPayload(input: unknown): ContactValidationResult {
  if (!input || typeof input !== "object") {
    return { ok: false, error: "Invalid request payload." };
  }

  const raw = input as RawContactInput;
  const website = typeof raw.website === "string" ? raw.website.trim() : "";

  if (website.length > 0) {
    return {
      ok: true,
      data: {
        name: "Bot",
        email: "noreply@example.com",
        message: "Honeypot triggered",
        projectType: "Other",
        isSpam: true,
      },
    };
  }

  const name = typeof raw.name === "string" ? raw.name.trim() : "";
  const email = typeof raw.email === "string" ? raw.email.trim().toLowerCase() : "";
  const message = typeof raw.message === "string" ? raw.message.trim() : "";
  const projectType =
    typeof raw.projectType === "string" && raw.projectType.trim().length > 0
      ? raw.projectType.trim().slice(0, 60)
      : "General";

  if (name.length < 2 || name.length > 100) {
    return { ok: false, error: "Please enter a name between 2 and 100 characters." };
  }

  if (email.length > 160 || !EMAIL_PATTERN.test(email)) {
    return { ok: false, error: "Please enter a valid email address." };
  }

  if (message.length < 10 || message.length > 4000) {
    return {
      ok: false,
      error: "Please share at least 10 characters about your project (max 4000).",
    };
  }

  return {
    ok: true,
    data: {
      name,
      email,
      message,
      projectType,
      isSpam: false,
    },
  };
}

export interface RateLimitResult {
  allowed: boolean;
  retryAfterSeconds: number;
}

export class SlidingWindowRateLimiter {
  private readonly maxRequests: number;
  private readonly windowMs: number;
  private readonly hits = new Map<string, number[]>();

  constructor(maxRequests = 5, windowMs = 10 * 60_000) {
    this.maxRequests = maxRequests;
    this.windowMs = windowMs;
  }

  check(key: string, nowMs = Date.now()): RateLimitResult {
    const cutoff = nowMs - this.windowMs;
    const recent = (this.hits.get(key) ?? []).filter((ts) => ts > cutoff);

    if (recent.length >= this.maxRequests) {
      const oldest = recent[0];
      const retryAfterSeconds = Math.max(
        1,
        Math.ceil((oldest + this.windowMs - nowMs) / 1000)
      );
      this.hits.set(key, recent);
      return { allowed: false, retryAfterSeconds };
    }

    recent.push(nowMs);
    this.hits.set(key, recent);

    // Periodically evict stale keys to avoid unbounded map growth
    if (this.hits.size > 500) {
      for (const [k, timestamps] of this.hits.entries()) {
        if (timestamps.every((ts) => ts <= cutoff)) {
          this.hits.delete(k);
        }
      }
    }

    return { allowed: true, retryAfterSeconds: 0 };
  }
}
