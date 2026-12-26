import { NextResponse } from "next/server";
import { PROFILE } from "@/lib/config";

type GhRepo = {
  name: string;
  html_url: string;
  homepage: string | null;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  fork: boolean;
  pushed_at: string;
  default_branch: string;
};
type GhEvent = {
  id: string;
  type: string;
  repo: { name: string };
  created_at: string;
  payload: { commits?: { message: string }[]; ref_type?: string };
};

const headers: HeadersInit = {
  Accept: "application/vnd.github+json",
  ...(process.env.GITHUB_TOKEN ? { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` } : {}),
};

async function gh<T>(path: string): Promise<T | null> {
  try {
    const res = await fetch(`https://api.github.com${path}`, {
      headers,
      next: { revalidate: 120 },
    });
    if (!res.ok) return null;
    return (await res.json()) as T;
  } catch {
    return null;
  }
}

export async function GET() {
  const u = PROFILE.handle;
  const [user, repos, events] = await Promise.all([
    gh<{ public_repos: number; followers: number; avatar_url: string }>(`/users/${u}`),
    gh<GhRepo[]>(`/users/${u}/repos?per_page=100&sort=pushed`),
    gh<GhEvent[]>(`/users/${u}/events/public?per_page=30`),
  ]);

  const cleanRepos = (repos ?? [])
    .filter((r) => !r.fork)
    .map((r) => ({
      name: r.name,
      url: r.html_url,
      homepage: r.homepage || null,
      description: r.description,
      language: r.language,
      stars: r.stargazers_count,
      pushedAt: r.pushed_at,
      active: Date.now() - new Date(r.pushed_at).getTime() < 7 * 86_400_000,
    }));

  // Recent public events, topped up with each repo's latest push when the events API (which can lag
  // by days) does not have it yet, so the feed is current and never blank. Newest first.
  const fromEvents = (events ?? []).slice(0, 30).map((e) => ({
    id: e.id,
    kind: e.type.replace("Event", "").toUpperCase(),
    repo: e.repo.name.split("/")[1] ?? e.repo.name,
    text:
      e.payload.commits?.[0]?.message ??
      (e.type === "PublicEvent" ? "repository made public" : (e.payload.ref_type ?? "activity")),
    at: e.created_at,
  }));
  // A push counts as covered only if that repo has an event at least as recent (10 min slack).
  const covered = (r: { name: string; pushedAt: string }) =>
    fromEvents.some((f) => f.repo === r.name && +new Date(f.at) >= +new Date(r.pushedAt) - 600_000);
  const fromPushes = cleanRepos
    .filter((r) => !covered(r))
    .map((r) => ({
      id: `${r.name}-${r.pushedAt}`,
      kind: "PUSH",
      repo: r.name,
      text: "latest push to default branch",
      at: r.pushedAt,
    }));
  const feed = [...fromEvents, ...fromPushes].sort((x, y) => +new Date(y.at) - +new Date(x.at)).slice(0, 30);

  return NextResponse.json({
    ok: Boolean(repos),
    user: user && { repos: user.public_repos, followers: user.followers },
    repos: cleanRepos,
    feed,
    fetchedAt: new Date().toISOString(),
  });
}
