import { NextRequest, NextResponse } from "next/server";

/**
 * MLS listing photos live on Cotality's CDN behind Incapsula, which refuses
 * hotlinks from other sites. This fetches them server-side with the referrer
 * IDX Broker's own pages send and serves the bytes from our origin.
 */
const ALLOWED = ["api.cotality.com", "api-trestle.corelogic.com"];
const REFERRER = "https://staceyleahyhomes.idxbroker.com/";

export async function GET(req: NextRequest) {
  const raw = req.nextUrl.searchParams.get("url") || "";
  let u: URL;
  try {
    u = new URL(raw);
  } catch {
    return new NextResponse(null, { status: 400 });
  }
  if (u.protocol !== "https:" || !ALLOWED.includes(u.hostname)) return new NextResponse(null, { status: 400 });

  const upstream = await fetch(u, {
    headers: {
      Referer: REFERRER,
      "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0 Safari/537.36",
    },
  });
  if (!upstream.ok) return new NextResponse(null, { status: upstream.status });

  return new NextResponse(await upstream.arrayBuffer(), {
    headers: {
      "Content-Type": upstream.headers.get("content-type") || "image/jpeg",
      "Cache-Control": "public, max-age=86400, s-maxage=604800, immutable",
    },
  });
}
