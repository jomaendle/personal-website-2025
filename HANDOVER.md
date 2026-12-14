# Handover: personal-website-2025

Read `CLAUDE.md` first. Load the `writing-voice` skill before touching any copy.

## State
- Branch `claude/busy-lovelace-le208h` is ahead of `main` by two fix commits (`ccf809c`, `bb9abc7`), the `origin/main` merge, and a copy edit. No PR yet. Ask Jo before opening or merging one.
- Fixed and verified on a production build against local stand-ins for Supabase and Resend:
  - `/api/unsubscribe?email=` no longer unsubscribes anyone. It emails a signed link and shows the same page for every address.
  - `/api/increment-view` uses compare-and-swap with retries. Heavy contention gives a 503, not a lost view.
  - `/api/subscribe` creates the contact only after the token secret exists, and notifies the owner only after the welcome email is sent.
  - Rate limit keys on the path without the query string.
  - `/api/og-image` answers 405 to non-GET and falls back on blank params. `/api/inquiry` sends `no-store`.
- Copy de-slopped: Stelio description (`lib/state/projects.ts`), Ruler blurb (`lib/state/crafts.ts`).

## Still open
1. PR the branch, wait for Vercel/Netlify checks, merge with Jo's go-ahead.
2. The signed unsubscribe link unsubscribes on a plain GET, so a mail scanner can trigger it. Make GET show a confirm button and POST do the work.
3. A failed welcome email leaves the contact in Resend while the visitor sees an error.
4. Never tested: the OG render-failure 500, the dev-only CSRF port 3001, Firefox and WebKit (only Chromium is installed in the cloud sandbox).
5. Check docs, sitemap and CLAUDE.md for stale Tonearm or `/crafts` mentions after PR #56.
6. About 26 Biome info notices and 22 CSS build warnings from the css-carousel post. Rules still ship.

## Verify
`rm -rf .next && pnpm build && PORT=3100 pnpm start`. Kill by port (`lsof -ti:3100 | xargs kill -9`), confirm one server listens. Test API routes against local fakes, not the live Supabase or Resend.
