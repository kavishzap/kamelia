import { NextResponse } from "next/server";
import { fetchTikTokCoverImage } from "@/lib/tiktok";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const id = searchParams.get("id")?.trim() ?? "";
  if (!/^\d{5,25}$/.test(id)) {
    return NextResponse.json({ error: "Invalid id" }, { status: 400 });
  }

  try {
    const image = await fetchTikTokCoverImage(id);
    if (!image) {
      return NextResponse.json({ error: "cover_unavailable" }, { status: 502 });
    }

    return new NextResponse(image.body, {
      status: 200,
      headers: {
        "Content-Type": image.contentType,
        "Cache-Control": "public, max-age=3600, stale-while-revalidate=86400",
      },
    });
  } catch {
    return NextResponse.json({ error: "fetch_failed" }, { status: 500 });
  }
}
