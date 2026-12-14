import type { NextApiRequest, NextApiResponse } from "next";

interface RateLimitEntry {
  count: number;
  resetTime: number;
}

// In-memory store for rate limiting.
//
// LIMITATION: On serverless/edge (e.g. Vercel), each function instance has its
// own module memory, so this counter is per-instance and best-effort only — a
// client whose requests land on different instances effectively gets a higher
// limit, and counts reset on cold starts. This is acceptable as a lightweight
// abuse deterrent for a low-traffic personal site. If abuse appears, upgrade to
// a shared store (Upstash Redis / Vercel KV) keyed the same way.
const rateLimitStore = new Map<string, RateLimitEntry>();

// Clean up expired entries periodically
const cleanup = setInterval(() => {
  const now = Date.now();
  for (const [key, entry] of rateLimitStore.entries()) {
    if (now > entry.resetTime) {
      rateLimitStore.delete(key);
    }
  }
}, 60000); // Clean up every minute
// Don't let the timer keep the process alive on its own.
cleanup.unref?.();

export interface RateLimitOptions {
  maxRequests: number;
  windowMs: number;
  message?: string;
}

/**
 * Extract the client IP address from request headers.
 * Handles x-forwarded-for as array or comma-separated string.
 * Takes the rightmost IP (closest to server) as it's most trustworthy.
 */
function getClientIp(req: NextApiRequest): string {
  const forwarded = req.headers["x-forwarded-for"];

  if (forwarded) {
    // Handle both array and string formats
    const ips = Array.isArray(forwarded) ? (forwarded[0] ?? "") : forwarded;
    if (ips) {
      // Split by comma and get the rightmost (most trusted) IP
      const ipList = ips.split(",").map((ip) => ip.trim());
      return ipList.at(-1) || "unknown";
    }
  }

  const realIp = req.headers["x-real-ip"];
  if (realIp) {
    const ip = Array.isArray(realIp) ? realIp[0] : realIp;
    if (ip) return ip;
  }

  return req.socket.remoteAddress || "unknown";
}

function rateLimit(options: RateLimitOptions) {
  return (req: NextApiRequest, res: NextApiResponse, next: () => void) => {
    const ip = getClientIp(req);

    // Path only: a query string (a fresh unsubscribe token, a cache-buster)
    // would otherwise give every request its own bucket and defeat the limit.
    const path = (req.url ?? "").split("?")[0];
    const key = `${ip}:${path}`;
    const now = Date.now();

    const entry = rateLimitStore.get(key);

    if (!entry || now > entry.resetTime) {
      // Reset window
      rateLimitStore.set(key, {
        count: 1,
        resetTime: now + options.windowMs,
      });
      return next();
    }

    if (entry.count >= options.maxRequests) {
      res.status(429).json({
        error: options.message || "Too many requests",
        retryAfter: Math.ceil((entry.resetTime - now) / 1000),
      });
      return;
    }

    entry.count++;
    rateLimitStore.set(key, entry);
    next();
  };
}

export function withRateLimit(
  handler: (req: NextApiRequest, res: NextApiResponse) => Promise<void> | void,
  options: RateLimitOptions,
) {
  return async (req: NextApiRequest, res: NextApiResponse) => {
    return new Promise<void>((resolve, reject) => {
      rateLimit(options)(req, res, () => {
        try {
          const result = handler(req, res);
          if (result instanceof Promise) {
            result.then(resolve).catch(reject);
          } else {
            resolve();
          }
        } catch (error) {
          reject(error);
        }
      });
    });
  };
}
