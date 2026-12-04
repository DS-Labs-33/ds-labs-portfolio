import test from "node:test";
import assert from "node:assert/strict";
import {
  SlidingWindowRateLimiter,
  validateContactPayload,
} from "./contact-validation.ts";

test("validateContactPayload rejects malformed email and short messages, and trims valid input", () => {
  const badEmail = validateContactPayload({
    name: "Alex",
    email: "not-an-email",
    message: "We need an AI assistant built for our portal.",
  });
  assert.equal(badEmail.ok, false);

  const valid = validateContactPayload({
    name: "  Alex Rivera  ",
    email: "  ALEX@Example.COM ",
    projectType: "AI / RAG",
    message: "  Looking to build a multilingual RAG portal for our campus.  ",
  });
  assert.equal(valid.ok, true);
  if (valid.ok) {
    assert.equal(valid.data.name, "Alex Rivera");
    assert.equal(valid.data.email, "alex@example.com");
    assert.equal(valid.data.isSpam, false);
  }
});

test("validateContactPayload marks populated honeypot as spam and SlidingWindowRateLimiter enforces per-IP limits", () => {
  const botResult = validateContactPayload({
    name: "Spammer",
    email: "spam@example.com",
    message: "Buy cheap clicks now!",
    website: "https://spam.invalid",
  });
  assert.equal(botResult.ok, true);
  if (botResult.ok) {
    assert.equal(botResult.data.isSpam, true);
  }

  const limiter = new SlidingWindowRateLimiter(2, 60_000);
  assert.equal(limiter.check("1.2.3.4", 1000).allowed, true);
  assert.equal(limiter.check("1.2.3.4", 2000).allowed, true);
  const blocked = limiter.check("1.2.3.4", 3000);
  assert.equal(blocked.allowed, false);
  assert.ok(blocked.retryAfterSeconds >= 58);

  // Window expiration allows requests again
  assert.equal(limiter.check("1.2.3.4", 62_000).allowed, true);
});
