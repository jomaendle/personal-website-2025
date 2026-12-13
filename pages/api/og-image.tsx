import type { NextApiRequest, NextApiResponse } from "next";
import { ImageResponse } from "next/og";

// Node runtime, the default. This route used `runtime: "edge"` until Next 16
// deprecated the Edge Runtime; `next/og` renders the same image under Node,
// so only the handler's signature changed.

/**
 * Sanitize OG image parameters to prevent abuse.
 * Limits length and trims whitespace.
 */
function sanitizeOgParam(
  param: string | null,
  maxLength: number,
  defaultValue: string,
): string {
  if (!param) return defaultValue;
  return param.trim().slice(0, maxLength);
}

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse,
) {
  const searchParams = new URL(req.url ?? "/", "http://localhost").searchParams;
  const title = sanitizeOgParam(searchParams.get("title"), 100, "Jo Maendle");
  const description = sanitizeOgParam(
    searchParams.get("description"),
    200,
    "Building for the Web.",
  );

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
        padding: "40px",
      }}
    >
      <h1 style={{ fontSize: "108px", margin: 0 }}>{title}</h1>
      <p style={{ fontSize: "32px", margin: "20px 0 0", color: "#a3a3a3" }}>
        {description}
      </p>
    </div>,
    {
      width: 1200,
      height: 630,
    },
  );

  // Keep ImageResponse's own headers (content type, cache policy), then send
  // the rendered PNG through the Node response.
  image.headers.forEach((value, key) => {
    res.setHeader(key, value);
  });
  res.status(image.status);
  res.send(Buffer.from(await image.arrayBuffer()));
}
