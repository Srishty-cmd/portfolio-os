# SRISHTY.OS — Planning & Architecture

> An interactive developer portfolio that "boots" like a robot operating system, with a 3D robot, synthesized sound and live GitHub data.

---

## 1. Vision & goals

| Goal | How it is achieved |
|---|---|
| **Authentic, not a template** | Hard-coded "Neon Circuit" HUD theme, robot boot sequence, hand-built 3D robot (no stock models) |
| **Feels alive** | Real-time GitHub feed (polled every 60 s), blinking/tracking robot, typed text, glitch title |
| **Audible personality** | Web Audio synth for all effects (boot hum, ticks, blips, arpeggio) plus two short pre-rendered robot voice clips (`public/welcome.wav`, `public/intro.wav`, local TTS + ring-mod/bit-crush) |
| **Recruiter-friendly** | Skippable intro, mute toggle, fast load, readable content, working GitHub / LinkedIn / email links |
| **Maintainable** | One config file (`lib/config.ts`) drives all links, skills and featured projects |

## 2. Tech stack & why

| Layer | Choice | Responsibility |
|---|---|---|
| Framework | **Next.js 16 (App Router) + TypeScript** | Routing, server route handlers, caching, deploy |
| Styling | **Tailwind CSS v4** | Theme tokens in `globals.css` (`@theme`), utility styling |
| 3D | **Three.js via React Three Fiber + drei** | Robot, starfield, scrolling grid floor |
| Timeline / scroll | **GSAP + ScrollTrigger** | Boot sequence timeline, section scroll-reveals |
| UI motion | **Motion (`motion/react`)** | Navbar underline, mobile menu, 3D tilt cards |
| Audio | **Web Audio API** (custom `lib/sound.ts`) | All sound effects |
| Email | **Resend** (optional, plain `fetch`) | Contact form delivery |

### Animation ownership (so libraries never fight)
- **GSAP** → boot sequence, scroll reveals
- **Motion** → UI state transitions (navbar, menu, card tilt)
- **R3F `useFrame`** → everything inside the 3D `<Canvas>`
- **Rule:** never animate the same element with two libraries.

## 3. System architecture

```mermaid
flowchart TD
  U[Visitor Browser] --> P[app/page.tsx]
  P --> S[components/Site.tsx — client shell]
  S --> B[BootSequence<br/>GSAP + Web Audio]
  S --> GP[GithubProvider<br/>polls every 60s]
  S --> N[Navbar<br/>Motion]
  S --> H[Hero<br/>+ RobotScene R3F]
  S --> A[About / Skills / Projects / Contact]
  GP -->|fetch /api/github| API1[/api/github route handler/]
  A -->|POST /api/contact| API2[/api/contact route handler/]
  API1 -->|cached 120s| GH[(GitHub REST API)]
  API2 -->|optional| RS[(Resend API)]
  S -.-> SND[lib/sound.ts<br/>Web Audio synth]
  S -.-> CFG[lib/config.ts<br/>single source of truth]
```

### Request / data flow
1. Browser loads a statically prerendered page (fast first paint; boot overlay is part of first paint).
2. `GithubProvider` calls `/api/github` immediately and every 60 s.
3. The route handler fetches **profile + repos + public events** from GitHub in parallel, with `next: { revalidate: 120 }` so GitHub is hit at most ~once per 2 min regardless of traffic (stays within the 60 req/h unauthenticated limit; add `GITHUB_TOKEN` for 5000/h).
4. Response is normalised (forks removed, `active` = pushed in last 7 days). If the account has **no public events**, the feed falls back to "latest push per repo" so it is never empty.
5. `Projects` merges curated cards (`FEATURED`) with live repo stats by repo name. A new feed id triggers a `ping` sound and highlight.

## 4. Experience flow

```
[ Idle screen: "CLICK TO INITIALIZE" ]   ← required click unlocks browser audio
        │
        ▼
[ Boot: robot face powers on, eyes blink, mouth equalizer,
  terminal lines type with key-click sounds, progress bar,
  "ACCESS GRANTED" arpeggio ]  ── [SKIP] available at any time
        │  (sessionStorage "sr-booted" → skipped on revisit in same session)
        ▼
[ Wipe transition → Portfolio ]
   HOME (3D robot + HEAR INTRO, typed role, section-jump buttons)
   ABOUT (terminal "whoami" + manifest)
   SKILLS (module cards + ticker)
   PROJECTS (3 cards with case files + scrollable LIVE GitHub feed)
   CONTACT (terminal-style form → API / mailto fallback)
```

## 5. Folder structure

```
app/
  layout.tsx            fonts (Space Grotesk, JetBrains Mono, VT323), metadata
  page.tsx              renders <Site />
  globals.css           Neon Circuit theme tokens + HUD utilities (.panel, .glitch, .scanlines…)
  api/github/route.ts   cached GitHub aggregation endpoint
  api/contact/route.ts  validated contact endpoint (honeypot, Resend)
  api/visits/route.ts   visitor counter (Upstash Redis in production, local file in dev)
components/
  Site.tsx              client shell: boot → providers → sections
  BootSequence.tsx      GSAP timeline + SVG robot + typed terminal + sound
  GithubProvider.tsx    context, 60 s polling, "new activity" detection
  Navbar.tsx            status strip, live clock, active-section spy, mute toggle
  Reveal.tsx            GSAP ScrollTrigger reveal wrapper + SectionTitle
  three/RobotScene.tsx  robot (pointer tracking, blink, click reaction), stars, grid floor
  Timeline.tsx          scroll-drawn rail (GSAP scrub) for Experience + Community
  Terminal.tsx          hidden command console (press `, or the >_ navbar button)
  VisitorCounter.tsx    footer counter (once per browser, hides itself if unconfigured)
  RevealEmail.tsx       click-to-reveal email + copy
  StaticRobot.tsx       SVG fallback when WebGL is unavailable
  sections/             Hero, RecruiterStrip, About, Experience, Skills, Projects, Leadership, Education, Contact, Footer
lib/
  config.ts             PROFILE, NAV, SKILLS, FEATURED  ← edit content here
  sound.ts              Web Audio synth + mute store + welcome voice clip
  intro.ts              robot self-intro: audio, timed captions, speaking state
  prefs.ts              plain-view store + WebGL check
  gsap.ts               one-time GSAP plugin registration
docs/ARCHITECTURE.md    this file
scripts/autosync.sh     commit + push helper (used by Claude Code Stop hook)
```

## 6. Design system — "Neon Circuit"

| Token | Hex | Role |
|---|---|---|
| `void` | `#04060A` | page background |
| `panel` / `panel2` | `#0A0F18` / `#0E1522` | surfaces |
| `lime` | `#B6FF3B` | primary signal: live, active, CTA |
| `violet` | `#8B5CFF` | secondary: depth, 3D glow |
| `coral` | `#FF4D6D` | alerts, robot "excited" state |
| `ice` | `#E8F0FF` | primary text |
| `dim` | `#7C8BA3` | muted text |

Typography: **VT323** (pixel headings) · **JetBrains Mono** (HUD labels) · **Space Grotesk** (body).
Signature motifs: cut-corner panels with lime brackets, blueprint grid, CRT scanlines, glitch title, `[BRACKETED_LABELS]`.

## 7. Performance, accessibility, resilience
- 3D canvas is **dynamically imported (`ssr:false`)** and only mounted after boot finishes; DPR capped at 1.75.
- Robot is built from primitives (no model download); stars/grid are cheap.
- `prefers-reduced-motion`: scroll reveals disabled, 3D frame loop set to `demand`, CSS animations off.
- Sound defaults on only after an explicit click; **mute persists** in `localStorage`.
- Boot is **skippable** and shown once per session.
- GitHub API failure → last good data kept; UI shows `SYNC…` instead of breaking.
- Contact form: server validation, honeypot, length limits; falls back to `mailto:` when email delivery isn't configured.

## 8. Configuration (env)

| Variable | Required | Purpose |
|---|---|---|
| `NEXT_PUBLIC_CONTACT_EMAIL` | recommended | shows EMAIL link + mailto fallback |
| `GITHUB_TOKEN` | recommended | raise GitHub rate limit (without it the feed can go blank when the 60/h limit is hit) |
| `RESEND_API_KEY`, `CONTACT_TO`, `CONTACT_FROM` | no | real email delivery |
| `UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN` | production only | visitor counter storage (dev uses `.data/visits.json`) |

Copy `.env.example` → `.env.local`. `.env*` is git-ignored (except the example).

## 9. Roadmap & status

| Phase | Status |
|---|---|
| 1 Foundation (scaffold, theme, config, sound) | ✅ done |
| 2 Signature experience (boot, 3D robot, navbar) | ✅ done |
| 3 Content & live data (LinkedIn content model, About, Experience, Skills, Projects + GitHub feed, Community, Education, Contact) | ✅ done |
| 4 Polish (favicon, OG image, terminal easter egg `` ` ``, click-to-reveal email, a11y/SEO metadata, résumé hook) | ✅ done |
| 5 Verify (Edge headless at 390/1024/1440: no JS errors, no overflow; Lighthouse mobile: Perf 98 · A11y 96→fixed · BP 100 · SEO 100) | ✅ done |
| 6 Content pass (case files, Frameloop, feed, skills, robot intro, visitor counter) | ✅ done |
| 7 Deploy (Vercel + env vars) | ⏸ deferred by owner |

### Added since the first build
- **RecruiterStrip** under the hero: résumé · LinkedIn · GitHub · reveal-email
- **Plain view** (`lib/prefs.ts`) and a static SVG robot when WebGL is unavailable; themed 404; GitHub Actions CI (tsc · lint · build)
- **Projects** are now three equal cards (iSkoolMate, MeetSphere, Frameloop), each with a **CASE FILE** modal written only from facts in the repos, docs and résumé. Frameloop's built and planned work are kept in separate sections. iSkoolMate's case file is deliberately minimal (company project, no public repository)
- Below the cards: one **scrollable live GitHub feed** (up to 30 items, repo names link to GitHub) and a "view all repositories" link. The old repo tag wall and the other five project cards were removed
- **Robot intro**: click the robot or `HEAR INTRO` for a spoken intro with live captions (`lib/intro.ts`, `public/intro.wav`); the boot also plays a short welcome clip
- **Visitor counter** in the footer via `/api/visits`
- **Themed profile photo** in About; hero simplified to name, role and section-jump buttons
- GitHub polling keeps the last good data when GitHub rate-limits, and shows an honest message instead of "no activity"

### Owner to-do
- Deploy to Vercel and add the env vars above (`GITHUB_TOKEN`, Resend, Upstash, contact email)
- Replace `public/resume.pdf` with a version without phone number and email (the repo is public, so the current file is exposed)
- iSkoolMate facts that can be shared (modules, role details, tech stack) for its case file
- Real About-section text in the owner's own voice
- MeetSphere: a screenshot for its card, sample data and a demo login, then a live URL
- Short descriptions on the GitHub repos

## 10. Git workflow
- `main` is the deployable branch; commits are small and conventional (`feat:`, `fix:`, `docs:`, `chore:`).
- A Claude Code **Stop hook** runs `scripts/autosync.sh` after each assistant turn: if the working tree has uncommitted changes it commits and pushes to `origin`.
