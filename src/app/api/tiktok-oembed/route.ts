import { NextResponse } from "next/server";
import {
  extractVideoIdFromUrl,
  fetchTikTokOEmbed,
  parseTikTokUrl,
  resolveTikTokUrl,
  tiktokCoverPath,
} from "@/lib/tiktok";

/**
 * Resolves TikTok share links to a video id and a same-origin cover image.
 * Short vt/vm links are expanded first because oEmbed rejects them, and
 * TikTok no longer returns thumbnail_url on video oEmbed responses.
 */
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const url = searchParams.get("url");
  if (!url?.trim()) {
    return NextResponse.json({ error: "Missing url" }, { status: 400 });
  }

  const parsed = parseTikTokUrl(url);
  if (!parsed) {
    return NextResponse.json({ error: "Only TikTok URLs are allowed" }, { status: 400 });
  }

  try {
    const resolved = await resolveTikTokUrl(parsed);
    let videoId = extractVideoIdFromUrl(resolved);

    const canonicalUrl = videoId
      ? `https://www.tiktok.com/@/video/${videoId}`
      : `${resolved.origin}${resolved.pathname}`;

    const oembed = await fetchTikTokOEmbed(canonicalUrl);
    videoId = videoId ?? oembed?.videoId ?? null;

    if (!videoId) {
      return NextResponse.json({ error: "video_unresolved" }, { status: 502 });
    }

    return NextResponse.json({
      videoId,
      thumbnailUrl: tiktokCoverPath(videoId),
      title: oembed?.title ?? null,
      authorName: oembed?.authorName ?? null,
    });
  } catch {
    return NextResponse.json({ error: "fetch_failed" }, { status: 500 });
  }
}
