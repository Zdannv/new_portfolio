# zdann.me: Player 01

Portfolio of Muhammad Zaidan Zhafiz Satrianto, built as a small arcade game.

**Theme: "Level Select".** Projects are levels, experience is a quest log, skills are keycaps, achievements live in a trophy room, and the contact section is a save point. Visitors earn their own achievements as they explore.

## Run it

```bash
npm install
npm run dev      # http://localhost:9002
npm run build
```

## What's interactive

| Feature | Where |
| --- | --- |
| iPhone-style boot screen with swipe-up unlock (first visit per session) | `components/game/boot-screen.tsx` |
| Pixel field that lights up around the cursor; click for a ripple | `components/fx/pixel-field.tsx` |
| Holographic player card: tilt it, click to flip | `components/sections/player-card.tsx` |
| Pinned horizontal "level select" for the featured projects | `components/sections/level-select.tsx` |
| Filterable grid of every project | `components/sections/all-levels.tsx` |
| Quest log timeline drawn as you scroll | `components/sections/quest-log.tsx` |
| 3D skill keyboard: click keys or type the letters | `components/sections/skill-keyboard.tsx` |
| Trophy room with evidence lightbox, plus a certificate inventory | `components/sections/trophy-room.tsx` |
| 10 visitor achievements as Game Center banners and a Game Center sheet, saved in localStorage | `components/game/game-provider.tsx`, `components/game/ios.tsx` |
| Spotlight-style search (⌘K, Ctrl+K or `/`) | `components/game/command-palette.tsx` |
| Chiptune sound effects synthesised with Web Audio (off by default) | `lib/sfx.ts` |
| Pixel-wipe page transitions | `app/template.tsx` |
| Konami code (↑↑↓↓←→←→BA) | party mode |

Respects `prefers-reduced-motion`: no boot screen, no smooth scroll, reduced animation.

## Editing content

Everything (projects, quests, trophies, certificates, skills, stats) is in **`src/lib/data.ts`**.
Project screenshots live in `public/work/<project>/` as WebP.

## Stack

Next.js 15 (App Router, every page prerendered as static HTML), React 18, Tailwind CSS, Framer Motion, Lenis.
Fonts: Unbounded, Geist, Geist Mono and Silkscreen.

## Inspiration

Ideas borrowed and remixed from open-source portfolios: the skill keyboard is inspired by
[Naresh Khatri's 3D portfolio](https://github.com/Naresh-Khatri/3d-portfolio) (MIT), the scroll
choreography by Next.js + Lenis portfolios such as [minipuft/portfolio](https://github.com/minipuft/portfolio) (MIT),
and the game framing by RPG-style developer portfolios. All code here is written from scratch.
