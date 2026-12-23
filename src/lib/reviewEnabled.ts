/**
 * The review pages expose answer keys, so they are off in production unless
 * REVIEW_ENABLED=true is set explicitly. next.config.ts inlines the flag at
 * BUILD time; setting it only at `next start` has no effect.
 */
export function reviewEnabled(): boolean {
  return process.env.NODE_ENV !== "production" || process.env.REVIEW_ENABLED === "true";
}
