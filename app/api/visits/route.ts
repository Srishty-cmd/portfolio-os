import { NextResponse } from "next/server";
import { promises as fs } from "node:fs";
import path from "node:path";

/**
 * Visitor counter.
 *  - production: Upstash Redis REST (UPSTASH_REDIS_REST_URL / _TOKEN). Without it → 501, footer hides the counter.
 *  - development: a local file (.data/visits.json, git-ignored) so you can see it work.
 */
const KEY = "srishty-os:visits";
// Tolerate values pasted with quotes, spaces, a "NAME=" prefix or a trailing slash.
const clean = (v?: string) =>
  v?.trim().replace(/^UPSTASH_REDIS_REST_(URL|TOKEN)=/, "").replace(/^["']+|["']+$/g, "").trim();
const URL_ = clean(process.env.UPSTASH_REDIS_REST_URL)?.replace(/\/+$/, "");
const TOKEN = clean(process.env.UPSTASH_REDIS_REST_TOKEN);
const FILE = path.join(process.cwd(), ".data", "visits.json");

async function upstash(cmd: "get" | "incr"): Promise<number> {
  const r = await fetch(`${URL_}/${cmd}/${KEY}`, {
    method: cmd === "incr" ? "POST" : "GET",
    headers: { Authorization: `Bearer ${TOKEN}` },
    cache: "no-store",
  });
  if (!r.ok) throw new Error("upstash " + r.status);
  const { result } = (await r.json()) as { result: number | string | null };
  return Number(result ?? 0);
}

async function file(cmd: "get" | "incr"): Promise<number> {
  let n = 0;
  try {
    n = (JSON.parse(await fs.readFile(FILE, "utf8")) as { count: number }).count || 0;
  } catch {}
  if (cmd === "incr") {
    n += 1;
    await fs.mkdir(path.dirname(FILE), { recursive: true });
    await fs.writeFile(FILE, JSON.stringify({ count: n }));
  }
  return n;
}

async function run(cmd: "get" | "incr") {
  try {
    if (URL_ && TOKEN) return NextResponse.json({ count: await upstash(cmd) });
    if (process.env.NODE_ENV !== "production") return NextResponse.json({ count: await file(cmd) });
    return NextResponse.json({ error: "not_configured" }, { status: 501 });
  } catch (e) {
    // "upstash 401" = wrong token; "network" = wrong or unreachable URL. Never includes the values.
    const reason = e instanceof Error && /^upstash \d+$/.test(e.message) ? e.message : "network";
    console.error("visits:", reason);
    return NextResponse.json({ error: "unavailable", reason }, { status: 503 });
  }
}

export const GET = () => run("get");
export const POST = () => run("incr");
