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
- Unsubscribe: GET shows a confirm button, POST unsubscribes (form body or one-click POST with the token in the URL). A failed welcome email removes a contact that request created and keeps one that already existed.
- Complexity: shared form validation in `lib/form-validation.ts`; subscribe, inquiry, env-validation, sitemap and `next.config.mjs` split into small functions. Biome's length and complexity rules are off for the gesture and physics code only (see CLAUDE.md).
- The carousel's `::scroll-marker` and `::scroll-button` rules moved to `public/css-carousel/pseudo-elements.css`, so the build no longer warns about them.
- Stale Tonearm comment in `next.config.mjs` removed.
- Copy de-slopped: Stelio description (`lib/state/projects.ts`), Ruler blurb (`lib/state/crafts.ts`).

## Still open
1. Under heavy contention on one article, `/api/increment-view` answers 503 to the readers that lose the race.
2. `pnpm dev` binds port 3000 on a fresh machine; CLAUDE.md says 3001. Jo's shell probably sets `PORT`. Check before changing either.

## Checked in Chromium, Firefox and WebKit
Ruler follows the pointer in all three. The carousel's pseudo-element stylesheet loads in all three; scroll-markers draw in Chromium, and Firefox and WebKit do not support them yet (the article's Browser Support section says so). Also checked: dev-only CSRF origins (3000 and 3001 pass, a foreign origin gets 403) and the OG render-failure path (500, logged).

## Verify
`rm -rf .next && pnpm build && PORT=3100 pnpm start`. Kill by port (`lsof -ti:3100 | xargs kill -9`), confirm one server listens. Test API routes against local fakes, not the live Supabase or Resend.
