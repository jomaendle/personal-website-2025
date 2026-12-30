import type { NextApiRequest, NextApiResponse } from "next";
import { ImageResponse } from "next/og";

/**
 * Sanitize OG image parameters to prevent abuse.
 * Limits length and trims whitespace.
 */
function sanitizeOgParam(
  param: string | null,
  maxLength: number,
  defaultValue: string,
): string {
  const trimmed = param?.trim().slice(0, maxLength);
  return trimmed || defaultValue;
}

/**
 * Runs on Node, the default: Next 16.5 deprecated the Edge Runtime. A Pages
 * API route on Node gets `req`/`res` rather than a Web Request, so the
 * rendered PNG is read out of the ImageResponse and sent through `res`.
 */
export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse,
) {
  if (req.method !== "GET" && req.method !== "HEAD") {
    res.setHeader("Allow", ["GET", "HEAD"]);
    res.status(405).end(`Method ${req.method} Not Allowed`);
    return;
  }

  const { searchParams } = new URL(req.url ?? "/", "http://localhost");
  const title = sanitizeOgParam(searchParams.get("title"), 100, "Jo Maendle");
  const description = sanitizeOgParam(
    searchParams.get("description"),
    200,
    "Building for the Web.",
  );

  try {
    const image = new ImageResponse(
      <div
        style={{
          background: "linear-gradient(135deg, #101010 0%, #1a1a1a 100%)",
          color: "#fff",
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          justifyContent: "center",
          padding: "40px 64px",
        }}
      >
        {/* An article's title runs to 60 characters: at a name's size it would
            fill the card. */}
        <h1
          style={{
            fontSize: title.length > 24 ? "76px" : "108px",
            lineHeight: 1.1,
            margin: 0,
          }}
        >
          {title}
        </h1>
        <p style={{ fontSize: "32px", margin: "20px 0 0", color: "#a3a3a3" }}>
          {description}
        </p>
      </div>,
      {
        width: 1200,
        height: 630,
      },
    );

    res.setHeader("Content-Type", "image/png");
    res.setHeader(
      "Cache-Control",
      image.headers.get("cache-control") ??
        "public, max-age=0, must-revalidate",
    );
    res.status(image.status).send(Buffer.from(await image.arrayBuffer()));
  } catch (error) {
    // ImageResponse renders lazily, so a failure shows up when the bytes are read.
    console.error("OG image render failed:", error);
    res.status(500).end("Could not render the image");
  }
}
