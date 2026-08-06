import { env } from "@/env";
import { Ratelimit } from "@upstash/ratelimit";
import { Redis } from "@upstash/redis";

/**
 * Stateless HTTP-based Upstash redis client instance
 * Optimized for nextjs app router (server action and Edge Middleware)
 */

export const redis = new Redis({
  url: env.UPSTASH_REDIS_REST_URL,
  token: env.UPSTASH_REDIS_REST_TOKEN,
});

/**
 * Rate Limiter instance for Authentication Routes (Login/Register/Reset).
 * Enforces strict limits: Maximum 5 attempts per
 */

export const authRateLimiter = new Ratelimit({
  redis,
  limiter: Ratelimit.slidingWindow(5, "1 m"),
  analytics: true,
  prefix: "@ratelimit/auth",
});

/**
 * Rate Limiter instance for High-Concurrency Slote locking and booking engine.
 * Enforces anti-bot protection: Maximum 10 lock/booking requests per 10 seconds
 */

export const bookingRateLimiter = new Ratelimit({
  redis,
  limiter: Ratelimit.slidingWindow(10, "10 s"),
  analytics: true,
  prefix: "@ratelimit/booking",
});
