import type { NextApiRequest, NextApiResponse } from "next";
import { composeMiddleware, withCsrfProtection } from "@/lib/csrf-protection";
import { withRateLimit } from "@/lib/rate-limit";
import { supabase } from "@/lib/supabaseClient";

// Validate slug format: only lowercase letters, numbers, and hyphens
const SLUG_PATTERN = /^[a-z0-9-]+$/;
function isValidSlug(slug: unknown): slug is string {
  if (typeof slug !== "string") return false;
  return SLUG_PATTERN.test(slug) && slug.length <= 100;
}

/** How often a lost race is retried before giving up. Reads of one article by many people at once are rare. */
const MAX_ATTEMPTS = 8;

/**
 * Adds one view and returns the new total, or null if every attempt lost a race.
 *
 * A read followed by a write loses views: two readers both see 10 and both
 * write 11. The update therefore only applies while the row still holds the
 * value that was read (`views = <read value>`). If another request got there
 * first, no row matches and the loop reads again. This stays atomic without a
 * database function. A missing row is created, and losing that race (a unique
 * violation) also just goes round again.
 */
async function recordView(slug: string): Promise<number | null> {
  for (let attempt = 0; attempt < MAX_ATTEMPTS; attempt++) {
    const { data: row, error: selectError } = await supabase
      .from("page_views")
      .select("views")
      .eq("slug", slug)
      .maybeSingle();
    if (selectError) throw selectError;

    if (!row) {
      const { error: insertError } = await supabase
        .from("page_views")
        .insert({ slug, views: 1 });
      if (!insertError) return 1;
      if (insertError.code !== "23505") throw insertError;
      continue; // Another request created the row first: read it again.
    }

    const { data: updated, error: updateError } = await supabase
      .from("page_views")
      .update({ views: row.views + 1 })
      .eq("slug", slug)
      .eq("views", row.views)
      .select("views");
    if (updateError) throw updateError;
    if (updated?.length === 1) return row.views + 1;
    // Someone else counted in between: read the new value and try again,
    // after a short random pause so simultaneous losers do not collide again.
    await new Promise((resolve) => setTimeout(resolve, Math.random() * 25));
  }
  return null;
}

async function handler(
  req: NextApiRequest,
  res: NextApiResponse,
): Promise<void> {
  if (req.method !== "POST") {
    res.setHeader("Allow", ["POST"]);
    res.status(405).end(`Method ${req.method} Not Allowed`);
    return;
  }

  const { slug } = req.body ?? {};
  if (!(slug && isValidSlug(slug))) {
    res.status(400).json({ error: "Invalid or missing slug" });
    return;
  }

  // A counter that changes on every call must never be cached.
  res.setHeader("Cache-Control", "no-store");

  try {
    const views = await recordView(slug);
    if (views === null) {
      res.setHeader("Retry-After", "1");
      res.status(503).json({ error: "Busy, please try again" });
      return;
    }
    res.status(200).json({ views });
  } catch (error) {
    console.error("Error recording page view:", error);
    res.status(500).json({ error: "Failed to update view count" });
  }
}

const middleware = composeMiddleware(withCsrfProtection, (h) =>
  withRateLimit(h, {
    maxRequests: 30,
    windowMs: 60 * 1000, // 30 requests per minute per IP
    message: "Too many requests, please try again later",
  }),
);

export default middleware(handler);
