# SRISHTY.OS — Flowcharts

## 1. Visitor journey

```mermaid
flowchart TD
  A([Visitor opens site]) --> B{Seen boot this session?}
  B -- Yes --> H
  B -- No --> C[Idle screen<br/>CLICK TO INITIALIZE<br/>unlocks audio]
  C --> D[Boot sequence<br/>robot powers on · terminal types · beeps]
  D -->|Skip anytime| E
  D --> E[ACCESS GRANTED chime<br/>wipe transition]
  E --> H[HOME<br/>3D robot · typed roles · live stats]
  H --> N{{Navbar — always visible<br/>section spy · SND on/off · GitHub}}
  N --> S1[ABOUT]
  N --> S2[EXPERIENCE]
  N --> S3[EDUCATION]
  N --> S4[SKILLS]
  N --> S5[PROJECTS + LIVE GITHUB FEED]
  N --> S6[CERTIFICATIONS]
  N --> S7[CONTACT]
  S5 --> P1[Code ↗ GitHub repo]
  S5 --> P2[Live ↗ deployed demo]
  S7 --> M1[Click to reveal email]
  S7 --> M2[Send form → inbox]
  S7 --> M3[LinkedIn ↗ / GitHub ↗]
  S1 --> R[Download résumé]
```

## 2. How the pieces connect (architecture)

```mermaid
flowchart LR
  subgraph Content["Content (you edit)"]
    CFG[lib/config.ts<br/>about · experience · education<br/>skills · certs · projects · links]
    ENV[.env.local<br/>email · keys]
  end
  subgraph UI["Browser UI"]
    BOOT[BootSequence<br/>GSAP + sound]
    SECT[Section components]
    R3F[3D robot<br/>Three.js / R3F]
    SND[Web Audio synth]
  end
  subgraph Server["Next.js server routes"]
    GHR[/api/github/]
    CTR[/api/contact/]
  end
  CFG --> SECT
  ENV --> CTR
  BOOT --> SND
  SECT --> SND
  SECT --> R3F
  SECT -->|poll 60s| GHR --> GH[(GitHub API)]
  SECT -->|submit| CTR --> RS[(Resend → your Gmail)]
```

## 3. Build & delivery pipeline

```mermaid
flowchart LR
  A[Your LinkedIn text] --> B[Structure into config.ts]
  B --> C[Build sections one by one]
  C --> D[Local check: lint · types · build · browser]
  D --> E[Commit + push → private repo portfolio-os]
  E --> F[Deploy on Vercel + env vars]
  F --> G([Live portfolio])
  D -- fix --> C
```
