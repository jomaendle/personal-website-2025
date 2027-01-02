import createMDX from "@next/mdx";

const FAVICON_CACHE = "public, max-age=604800, stale-while-revalidate=86400";
const NO_STORE = "no-store, no-cache, must-revalidate";

/** A `headers()` rule from a plain object. */
const route = (source, headers) => ({
  source,
  headers: Object.entries(headers).map(([key, value]) => ({ key, value })),
});
const cache = (source, value) => route(source, { "Cache-Control": value });

/** Pages with a markdown version beside them, at the same path plus `.md`. */
const MARKDOWN_PAGES = [
  "/webdesign",
  "/web-apps",
  "/ki-schulung",
  "/business",
].flatMap((page) => [page, `${page}/en`]);

/** @type {import('next').NextConfig} */
// Content-Security-Policy. Kept deliberately explicit about the third
// parties this site loads:
//  - Plausible analytics (script + beacon)
//  - Supabase (view counter, connect)
//  - Giscus comments (script + iframe embed)
//  - Sandpack / CodeSandbox live demos (needs 'unsafe-eval' + blob: workers
//    and codesandbox iframes)
// 'unsafe-inline'/'unsafe-eval' are required by Next's inline bootstrap and
// Sandpack's bundler respectively; tighten with nonces if those are removed.
const contentSecurityPolicy = [
  "default-src 'self'",
  "base-uri 'self'",
  "object-src 'none'",
  "frame-ancestors 'none'",
  "form-action 'self'",
  "manifest-src 'self'",
  "img-src 'self' data: blob: https:",
  // The /ios Music app streams Car Kids songs from
  // the radio site's Blob store. Without this, media falls back to
  // default-src 'self' and the browser rejects the source outright: the
  // <audio> element reports MEDIA_ERR_SRC_NOT_SUPPORTED and plays nothing.
  "media-src 'self' https://07jxyxihso69c0vd.public.blob.vercel-storage.com",
  "font-src 'self' data:",
  "style-src 'self' 'unsafe-inline' https://giscus.app",
  // va.vercel-scripts.com serves both @vercel/analytics and
  // @vercel/speed-insights. Both are mounted in app/layout.tsx but were
  // absent from this policy, so the browser blocked them in production as
  // well as dev — the site shipped both libraries and recorded nothing.
  "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://plausible.io https://giscus.app https://*.codesandbox.io https://va.vercel-scripts.com",
  "connect-src 'self' https://*.supabase.co https://plausible.io https://giscus.app https://*.codesandbox.io https://api.webstatus.dev https://va.vercel-scripts.com https://vitals.vercel-insights.com",
  "frame-src 'self' https://giscus.app https://codesandbox.io https://*.codesandbox.io",
  "worker-src 'self' blob:",
  "child-src 'self' blob:",
].join("; ");

const nextConfig = {
  pageExtensions: ["mdx", "jsx", "js", "ts", "tsx"],
  // The React Compiler memoizes components and hooks on its own, so a
  // clock tick or a drag's state change re-renders only what it touches.
  reactCompiler: true,
  experimental: {
    // No `viewTransition` flag: Next 16 removed it, and this site never needed
    // it anyway — navigation transitions come from `next-view-transitions`
    // (which drives `document.startViewTransition` itself), not from React's
    // `<ViewTransition>`.
    optimizePackageImports: [
      "framer-motion",
      "lucide-react",
      "@radix-ui/react-slot",
      "@radix-ui/react-tabs",
      "@codesandbox/sandpack-react",
    ],
  },
  images: {
    // The first one the browser takes: AVIF is the smaller of the two.
    formats: ["image/avif", "image/webp"],
    // Car Kids cover art for the /ios Music app, from the radio site's
    // Vercel Blob store. Only the covers folder: the songs are streamed as
    // media, never through the optimiser.
    remotePatterns: [
      {
        protocol: "https",
        hostname: "07jxyxihso69c0vd.public.blob.vercel-storage.com",
        pathname: "/covers/**",
      },
    ],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048],
    // 224 is here for the homepage image stack. Its prints ask for the width
    // they reach lifted by a click, which differs by viewport and orientation
    // (see `sizesFor`): 320/208px above 640px wide, 192/128px below. At 1×
    // those land on 384/224 and 224/128, at 2× on 640/640 and 384/256.
    imageSizes: [16, 32, 48, 64, 96, 128, 224, 256, 384],
    // The homepage image stack asks for 90: a print opened by a click is
    // held at 2.13x and read as a photograph, not a thumbnail, and 80 was
    // visibly soft there. 75 stays for everything else. Next 16 only serves
    // qualities listed here.
    qualities: [75, 90],
    minimumCacheTTL: 31536000, // 1 year
    dangerouslyAllowSVG: false,
    contentDispositionType: "attachment",
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
  },
  compress: true,
  poweredByHeader: false,
  generateEtags: true,
  trailingSlash: false,
  async redirects() {
    // /about folded into the homepage; the iPhone mode became /ios
    // (IOS_PATH), and links to /iphone were already shared. /iphone gets its
    // own rule although `:path*` matches it too: on Vercel the empty match
    // leaves a trailing slash (/ios/), which costs a second redirect.
    return [
      { source: "/about", destination: "/", permanent: true },
      { source: "/iphone", destination: "/ios", permanent: true },
      { source: "/iphone/:path*", destination: "/ios/:path*", permanent: true },
      // One craft left, and the homepage shows it in full.
      { source: "/crafts", destination: "/", permanent: false },
    ];
  },
  // An assistant that asks for markdown gets the page as markdown, under the
  // same address. Browsers never ask for it.
  async rewrites() {
    return {
      beforeFiles: MARKDOWN_PAGES.map((page) => ({
        source: page,
        has: [
          { type: "header", key: "accept", value: "(.*)text/markdown(.*)" },
        ],
        destination: `${page}.md`,
      })),
    };
  },
  async headers() {
    return [
      // The layout is shared and says `lang="en"`, so the German pages name
      // their language here as well. Each one also points to its markdown.
      ...MARKDOWN_PAGES.map((page) =>
        route(page, {
          "Content-Language": page.endsWith("/en") ? "en" : "de",
          Link: `<${page}.md>; rel="alternate"; type="text/markdown"`,
        }),
      ),
      // No rule for `/_next/static/:path*`. Next serves its own hashed chunks
      // as `public,max-age=31536000,immutable` already, so the rule only
      // duplicated the framework's own header — and Next 16 warns about custom
      // Cache-Control under `/_next/` because it can break dev behaviour.
      // Everything below is in `public/`, which gets no automatic caching.
      cache("/fonts/:path*", "public, max-age=31536000, immutable"),
      // Images and videos in public directory
      ...["webp", "png", "jpg", "gif", "mp4"].map((ext) =>
        cache(
          `/:slug/:path*.${ext}`,
          "public, max-age=31536000, stale-while-revalidate=86400",
        ),
      ),
      cache("/favicon-:size.png", FAVICON_CACHE),
      cache("/favicon.ico", FAVICON_CACHE),
      // Giscus theme endpoint - needs CORS and caching for external iframe access
      route("/api/giscus-theme", {
        "Content-Type": "text/css; charset=utf-8",
        "Access-Control-Allow-Origin": "*",
        "Access-Control-Allow-Methods": "GET, OPTIONS",
        "Access-Control-Allow-Headers": "Content-Type, Authorization",
        Vary: "Origin",
        "Cache-Control": "public, max-age=60, stale-while-revalidate=300",
      }),
      // Generic security headers for all routes
      route("/(.*)", {
        "X-Frame-Options": "DENY",
        "X-Content-Type-Options": "nosniff",
        "Referrer-Policy": "strict-origin-when-cross-origin",
        "X-DNS-Prefetch-Control": "on",
        "Strict-Transport-Security": "max-age=31536000; includeSubDomains",
        "Permissions-Policy": "camera=(), microphone=(), geolocation=()",
        "Content-Security-Policy": contentSecurityPolicy,
      }),
      // Specific API routes that need no-cache
      ...[
        "contact",
        "inquiry",
        "subscribe",
        "unsubscribe",
        "increment-view",
      ].map((name) => cache(`/api/${name}`, NO_STORE)),
    ];
  },
};

const withMDX = createMDX();

export default withMDX(nextConfig);
