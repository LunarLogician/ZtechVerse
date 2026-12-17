import { NextResponse } from "next/server";

export const revalidate = 300;

const TARGETS = [
  { id: "everlearn-ai", url: "https://everlearnai.live" },
  { id: "devpost-ai", url: "https://devpostfe.vercel.app" },
  { id: "bu-buddy", url: "https://bubuddy.site" },
];

async function probe(target) {
  const start = Date.now();
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 3500);
  try {
    let res = await fetch(target.url, {
      method: "HEAD",
      signal: controller.signal,
      cache: "no-store",
    });
    if (res.status === 405 || res.status === 403) {
      res = await fetch(target.url, {
        method: "GET",
        signal: controller.signal,
        cache: "no-store",
      });
    }
    const ms = Date.now() - start;
    return [target.id, { ok: res.ok, status: res.status, ms }];
  } catch {
    return [target.id, { ok: false, status: 0, ms: Date.now() - start }];
  } finally {
    clearTimeout(timeout);
  }
}

export async function GET() {
  const results = await Promise.all(TARGETS.map(probe));
  return NextResponse.json(
    { checkedAt: new Date().toISOString(), services: Object.fromEntries(results) },
    {
      headers: {
        "Cache-Control": "public, s-maxage=300, stale-while-revalidate=600",
      },
    }
  );
}

