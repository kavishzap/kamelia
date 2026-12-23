const UA =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36";

const TIKTOK_FETCH_HEADERS = {
  "User-Agent": UA,
  Accept: "text/html,application/json;q=0.9,*/*;q=0.8",
};

export function isTikTokHost(hostname: string): boolean {
  const host = hostname.toLowerCase();
  return host === "tiktok.com" || host.endsWith(".tiktok.com");
}

export function isTikTokCdnHost(hostname: string): boolean {
  const host = hostname.toLowerCase();
  return (
    host === "tiktokcdn.com" ||
    host.endsWith(".tiktokcdn.com") ||
    host === "tiktokcdn-us.com" ||
    host.endsWith(".tiktokcdn-us.com") ||
    host === "tiktokcdn-eu.com" ||
    host.endsWith(".tiktokcdn-eu.com")
  );
}

export function parseTikTokUrl(raw: string): URL | null {
  try {
    const parsed = new URL(raw);
    if (parsed.protocol !== "https:" && parsed.protocol !== "http:") return null;
    if (!isTikTokHost(parsed.hostname)) return null;
    return parsed;
  } catch {
    return null;
  }
}

export function extractVideoIdFromUrl(url: URL): string | null {
  const pathId = url.pathname.match(/\/video\/(\d+)/)?.[1];
  if (pathId) return pathId;
  const shareId = url.searchParams.get("share_item_id");
  if (shareId && /^\d+$/.test(shareId)) return shareId;
  return null;
}

export function extractVideoIdFromOEmbed(data: {
  html?: string;
  embed_product_id?: string;
}): string | null {
  if (data.embed_product_id && /^\d+$/.test(data.embed_product_id)) {
    return data.embed_product_id;
  }
  const html = data.html ?? "";
  const player = html.match(/\/player\/v1\/(\d+)/);
  if (player?.[1]) return player[1];
  const embed = html.match(/tiktok\.com\/embed\/v2\/(\d+)/);
  if (embed?.[1]) return embed[1];
  const path = html.match(/\/video\/(\d+)/);
  if (path?.[1]) return path[1];
  const dataId = html.match(/data-video-id="(\d+)"/);
  if (dataId?.[1]) return dataId[1];
  return null;
}

function decodeTikTokUrl(raw: string): string {
  return raw
    .replace(/\\u002F/gi, "/")
    .replace(/\\\//g, "/")
    .replace(/&amp;/g, "&");
}

export function extractCoverUrl(html: string): string | null {
  const patterns = [
    /"originCover"\s*:\s*"(https:[^"]+)"/,
    /"cover"\s*:\s*"(https:[^"]+)"/,
    /href="(https:[^"]+)"[^>]*data-source="ssr-cover-preload"/,
    /data-source="ssr-cover-preload"[^>]*href="(https:[^"]+)"/,
  ];

  for (const pattern of patterns) {
    const match = html.match(pattern);
    if (!match?.[1]) continue;
    const decoded = decodeTikTokUrl(match[1]);
    try {
      const parsed = new URL(decoded);
      if (parsed.protocol === "https:" && isTikTokCdnHost(parsed.hostname)) {
        return parsed.toString();
      }
    } catch {
      // Try the next pattern.
    }
  }

  return null;
}

export async function resolveTikTokUrl(url: URL): Promise<URL> {
  const res = await fetch(url.toString(), {
    method: "GET",
    redirect: "follow",
    headers: TIKTOK_FETCH_HEADERS,
    next: { revalidate: 3600 },
  });

  const finalUrl = parseTikTokUrl(res.url || url.toString());
  if (!finalUrl) {
    throw new Error("redirect_blocked");
  }
  return finalUrl;
}

export async function fetchTikTokOEmbed(canonicalUrl: string): Promise<{
  videoId: string | null;
  title: string | null;
  authorName: string | null;
} | null> {
  const oembedUrl = `https://www.tiktok.com/oembed?url=${encodeURIComponent(canonicalUrl)}`;
  const res = await fetch(oembedUrl, {
    headers: { "User-Agent": UA, Accept: "application/json" },
    next: { revalidate: 3600 },
  });
  if (!res.ok) return null;

  const data = (await res.json()) as {
    html?: string;
    title?: string;
    author_name?: string;
    embed_product_id?: string;
  };

  return {
    videoId: extractVideoIdFromOEmbed(data),
    title: data.title ?? null,
    authorName: data.author_name ?? null,
  };
}

export async function fetchTikTokCoverUrl(videoId: string): Promise<string | null> {
  const pageUrl = `https://www.tiktok.com/@/video/${videoId}`;
  const res = await fetch(pageUrl, {
    headers: TIKTOK_FETCH_HEADERS,
    next: { revalidate: 3600 },
  });
  if (!res.ok) return null;
  const html = await res.text();
  return extractCoverUrl(html);
}

export async function fetchTikTokCoverImage(
  videoId: string,
): Promise<{ body: ArrayBuffer; contentType: string } | null> {
  const coverUrl = await fetchTikTokCoverUrl(videoId);
  if (!coverUrl) return null;

  const res = await fetch(coverUrl, {
    headers: {
      "User-Agent": UA,
      Accept: "image/avif,image/webp,image/apng,image/*,*/*;q=0.8",
      Referer: "https://www.tiktok.com/",
    },
    next: { revalidate: 3600 },
  });
  if (!res.ok) return null;

  const contentType = res.headers.get("content-type") ?? "image/jpeg";
  if (!contentType.startsWith("image/")) return null;

  return { body: await res.arrayBuffer(), contentType };
}

export function tiktokCoverPath(videoId: string): string {
  return `/api/tiktok-cover?id=${encodeURIComponent(videoId)}`;
}
