# SRISHTY.OS — Implementation Plan

Rule for every step: **build → verify (types · lint · build · browser) → commit → push → next step.**
Commits use conventional messages (`feat:`, `fix:`, `docs:`, `chore:`). Repo: `Srishty-cmd/portfolio-os` (private).

```mermaid
flowchart TD
  S0([START]) --> P0[STEP 0 · Content intake<br/>LinkedIn text/PDF from Srishty]
  P0 --> C0[(commit+push<br/>docs: content intake)]
  C0 --> P1[STEP 1 · Content model<br/>typed data in lib/config.ts<br/>about · experience · education<br/>skills · certs · projects · links]
  P1 --> R1{Srishty approves<br/>the wording?}
  R1 -- edit --> P1
  R1 -- yes --> C1[(commit+push<br/>feat: content model)]
  C1 --> P2[STEP 2 · Hero + About<br/>real headline, summary,<br/>stats, résumé button]
  P2 --> C2[(commit+push)]
  C2 --> P3[STEP 3 · Experience + Education<br/>scroll-drawn system-log timeline GSAP]
  P3 --> C3[(commit+push)]
  C3 --> P4[STEP 4 · Skills + Certifications<br/>grouped modules, cert cards]
  P4 --> C4[(commit+push)]
  C4 --> P5[STEP 5 · Projects<br/>real descriptions, live links,<br/>screenshots, GitHub feed kept]
  P5 --> C5[(commit+push)]
  C5 --> P6[STEP 6 · Contact + email<br/>click-to-reveal email<br/>Resend → Gmail inbox]
  P6 --> C6[(commit+push)]
  C6 --> P7[STEP 7 · Polish<br/>favicon · OG image · terminal easter egg<br/>a11y · reduced-motion · mobile pass]
  P7 --> C7[(commit+push)]
  C7 --> P8[STEP 8 · Verify<br/>browser walkthrough · Lighthouse ≥ 90]
  P8 --> R8{Issues?}
  R8 -- yes --> P7
  R8 -- no --> P9[STEP 9 · Deploy<br/>Vercel + env vars<br/>custom domain optional]
  P9 --> C9[(commit+push<br/>docs: live URL)]
  C9 --> E([LIVE])
```

## Step detail

| # | Step | Files touched | Done when |
|---|---|---|---|
| 0 | Content intake | `docs/` only | LinkedIn data received |
| 1 | Content model | `lib/config.ts` | all text typed + approved by owner |
| 2 | Hero + About | `Hero.tsx`, `About.tsx` | real headline/summary shown; résumé link works |
| 3 | Experience + Education | new `Experience.tsx`, `Education.tsx`, `Nav` | timeline animates on scroll; nav spy includes them |
| 4 | Skills + Certs | `Skills.tsx`, new `Certifications.tsx` | grouped from real data; empty sections omitted |
| 5 | Projects | `Projects.tsx`, `config.ts`, `public/` | each card has true blurb, links, image |
| 6 | Contact | `Contact.tsx`, `/api/contact`, `.env.local` | reveal button shows email; test message lands in Gmail |
| 7 | Polish | `app/`, `public/`, `components/` | favicon + share image; keyboard + reduced-motion OK |
| 8 | Verify | — | no console errors; Lighthouse perf ≥ 90 mobile |
| 9 | Deploy | Vercel settings | public URL loads; env vars set; README updated |

## Safeguards
- Email is read from `NEXT_PUBLIC_CONTACT_EMAIL` / `.env.local` (git-ignored); the reveal button swaps in the address on click so it is not plain text in the initial HTML.
- No LinkedIn data is invented: sections with no data are omitted.
- `scripts/autosync.sh` (Claude Code Stop hook) also commits + pushes any leftover changes after each turn.
