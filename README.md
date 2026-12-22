# SRISHTY.OS: Portfolio

An interactive developer portfolio that boots like a robot operating system: synthesized sound, a 3D robot that introduces its owner, live GitHub data, and case files for each featured project.

**Stack:** Next.js 16 (App Router) · TypeScript · Tailwind CSS v4 · Three.js (React Three Fiber) · GSAP · Motion

## Features

- **Boot sequence** with synthesized Web Audio sound and a short robot voice line. It is skippable, shown once per session, and there is a plain-text view for anyone who prefers it.
- **3D robot** built from primitives. It tracks the pointer, and clicking it (or `HEAR INTRO`) plays a short spoken intro with live captions.
- **Projects** shown as three cards (each with a case file), plus a scrollable **live GitHub feed** that polls every 60 seconds.
- **Contact form** with validation and a honeypot. It sends through Resend when configured, and falls back to `mailto:` otherwise. The email address stays hidden until clicked.
- **Terminal** console (press the backtick key) with a few commands.
- **Footer visitor counter** (counts each browser once; needs Upstash in production).
- Accessibility and resilience: reduced-motion support, WebGL fallback, mute toggle remembered between visits, themed 404, Open Graph image.

## Run locally

```bash
npm install
cp .env.example .env.local   # all optional, see below
npm run dev                  # http://localhost:3000
```

Other scripts: `npm run build`, `npm run start`, `npm run lint`, `npx tsc --noEmit`. CI (GitHub Actions) runs type-check, lint and build.

## Environment variables

All are optional. Copy `.env.example` to `.env.local` (git-ignored).

| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_CONTACT_EMAIL` | Address shown by the click-to-reveal button and used for the `mailto:` fallback |
| `GITHUB_TOKEN` | Raises the GitHub API limit from 60 to 5000 requests per hour (a token with no scopes is enough) |
| `RESEND_API_KEY`, `CONTACT_TO`, `CONTACT_FROM` | Real email delivery from the contact form |
| `UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN` | Visitor counter in production (in development it uses a local file) |
| `NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_RESUME_URL`, `NEXT_PUBLIC_PHOTO_URL` | Optional overrides |

Never commit real keys. Only `.env.example` is tracked.

## Edit the content

Everything personal lives in [`lib/config.ts`](lib/config.ts): profile and links, skills, the three featured projects and their case files, experience, education and leadership. Components only render this data.

## Project structure

```
app/            layout, page, themed 404, OG image, API routes (github, contact, visits)
components/     Site shell, boot sequence, navbar, terminal, sections/, three/ (robot scene)
lib/            config (content), sound (Web Audio), intro (robot intro), prefs, gsap setup
public/         résumé, profile photo, project cover, short robot voice clips
docs/           architecture, flowcharts, design spec, implementation plan
```

## Docs

- [Architecture and status](docs/ARCHITECTURE.md)
- [Flowcharts](docs/FLOWCHART.md) · [Design spec](docs/DESIGN_SPEC.md) · [Implementation plan](docs/IMPLEMENTATION_PLAN.md)

## Deployment

Designed for Vercel. Add the environment variables above in the project settings. Without `RESEND_API_KEY` the contact form uses the `mailto:` fallback, and without the Upstash keys the visitor counter hides itself.
