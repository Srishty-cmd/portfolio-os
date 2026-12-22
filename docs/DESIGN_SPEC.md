# SRISHTY.OS — Design Spec (Neon Circuit)

## 1. Colour (exact)

| Token | Hex | Use |
|---|---|---|
| void | `#04060A` | page background |
| panel | `#0A0F18` | cards, sections tint |
| panel2 | `#0E1522` | panel gradient top |
| line | `rgba(182,255,59,0.16)` | all 1px borders |
| **lime** | `#B6FF3B` | primary: live status, CTA fill, active nav, boot text, brackets |
| **violet** | `#8B5CFF` | secondary: 3D glow, LinkedIn, secondary labels, orbit ring |
| **coral** | `#FF4D6D` | accent: robot "excited", antenna bulb, errors (max 1 per screen) |
| ice | `#E8F0FF` | headings, body on dark |
| dim | `#7C8BA3` | captions, metadata, placeholders |
| amber dot | `#FFCF4D` | terminal window dot only |

Glow: `0 0 24px rgba(182,255,59,.35)` (hover `.6`). Grid: lime 5% / violet 7%, cells 24px and 120px.
Rule: lime = "alive"; violet = depth; coral = rare emphasis. Never more than 3 hues on screen.

## 2. Typography

| Role | Font | Size | Style |
|---|---|---|---|
| Hero name | VT323 | 72 / 96 / 128px (mobile / sm / lg) | lime, glow, glitch layers |
| Section titles | VT323 | 48–60px | uppercase, ice |
| Card titles | VT323 | 30px | uppercase |
| HUD labels, nav, buttons | JetBrains Mono | 10–14px | uppercase, tracking 0.1–0.15em, `[BRACKETS]` |
| Terminal text | JetBrains Mono | 13–14px | line-height 1.75 |
| Body | Space Grotesk | 16–18px | line-height 1.6, `dim` colour, max ~65ch |

## 3. Animation

| Element | Spec |
|---|---|
| Boot | ~6s total; progress bar 4.2s; text types at ~18ms/char; key-tick every 2 chars; eye power-on 0.25s; blink every ~1.6s; mouth equalizer 120ms steps |
| Exit wipe | 0.8s `power4.inOut` clip-path from bottom |
| Scroll reveal | y 36→0, opacity 0→1, 0.7s `power3.out`, stagger 0.08s, triggers at 82% viewport, once |
| Hero entrance | 1s fade + 24px rise after boot |
| Typed role | type 65ms, delete 28ms, hold 1.4s |
| Glitch title | 2.7–3.2s loop, 2 colour layers (violet / coral), brief jitter ±3px |
| Cards | 3D tilt ±9°, spring stiffness 200 / damping 18, perspective 900px |
| Navbar underline | shared-layout slide (Motion) |
| Robot | float speed 2; head follows pointer (damp 4); blink every 3.5s; ring 0.8 rad/s; click → coral flash 0.9s |
| Floor / stars | grid scrolls 0.6 u/s; 1800 stars, fog 8–26 |
| Marquee | 32s linear loop |
| Reduced motion | reveals off, 3D frameloop `demand`, CSS animation off |

## 4. Styling rules

- **Shape:** sharp corners (radius 0). Panels have 12px cut corners + 14px lime brackets top-left / bottom-right.
- **Layout:** max-width 1280px, side padding 16 / 24px, section padding 96px vertical, 1px `line` dividers.
- **Buttons:** primary = lime fill + void text + glow; secondary = 1px line border, hover turns lime/violet.
- **Overlays:** CRT scanlines (4px, 30% opacity) + blueprint grid.
- **Copy tone:** terminal voice (`> hello, world`, `[ONLINE]`, `// 01_IDENTITY`).
- **Status chips:** `ACTIVE` (lime, pinging dot) = pushed in last 7 days, `STABLE` (violet) otherwise.

## 5. Sound (synthesized, no files)

| Event | Sound |
|---|---|
| Typing | square 1.4–1.9 kHz, 30ms, vol 0.025 |
| Hover | square 880Hz, 50ms |
| Click | 660Hz → 990Hz double beep |
| Boot | sawtooth 55Hz hum + sweep up to 1.4 kHz over 1.6s |
| Access granted | arpeggio 523 / 659 / 784 / 1047Hz |
| New GitHub activity | sine 1568 → 2093Hz ping |
| Error | sawtooth 220 → 90Hz |
Master default: on after the first click; mute persists.
