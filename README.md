# CourseLoad — Course Load Planner

A warm, editorial course load planner for a calmer enrollment day. It opens
with your actual CIT-U study load, lets you test changes, and keeps your units
inside the 15–24 sweet spot.

## What it does

- **Your load on arrival** — the seven subjects from your 1st Semester,
  AY 2026–2027 study load start enrolled, so the dashboard reflects your term
  immediately.
- **Enroll / drop courses** — every card toggles your active load instantly.
- **Live unit tracking** — an animated progress ring shows total units against
  the 24-unit ceiling, with a clear status: empty, light, balanced, or
  overloaded.
- **Smart feedback** — toast notifications, an enrolled-course sidebar with
  quick drop buttons, and a small celebration when you reach a balanced load.
- **Persistent plans** — your selection is saved to `localStorage`, so a refresh
  never loses your changes. Reset clears everything in one click.
- **Accessible by default** — semantic controls, `aria-pressed`, a labelled
  progressbar, live status announcements, visible focus rings, and
  `prefers-reduced-motion` support.

## The rules (unchanged system logic)

| Rule | Value |
| --- | --- |
| Minimum comfortable load | 15 units |
| Maximum allowed load | 24 units |
| Under 15 units | Light load — you can add more |
| 15–24 units | Balanced — ready to go |
| Over 24 units | Over the limit — drop a course |

## Design language

The UI deliberately avoids the usual dark-blue/purple "AI dashboard" look:

- **Warm paper palette** — ivory background, ink text, terracotta, ochre, sage,
  and clay accents.
- **Editorial typography** — Fraunces for display, Inter for body, JetBrains
  Mono for labels and course codes.
- **Print-inspired details** — a study-load ticket, dashed rules, numbered
  course entries, marker highlights, and crisp borders instead of glass and
  neon glows.
- **Self-hosted fonts** via Fontsource, so builds never depend on a Google
  Fonts connection.

## Tech stack

- **Next.js 16** (App Router, static output) + **React 19**
- **TypeScript** with strict types
- **Tailwind CSS v4** with a custom warm design system
- **Fontsource** variable fonts (Fraunces, Inter, JetBrains Mono)
- Zero runtime UI dependencies beyond React — icons, confetti, and animation are
  hand-rolled

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) — it redirects to `/courses`.

```bash
npm run lint    # ESLint
npm run build   # production build
npm start       # serve the build
```

## Project structure

```
src/
├─ app/
│  ├─ layout.tsx          # fonts, metadata, theme color
│  ├─ globals.css         # warm paper theme, surfaces, motion tokens
│  ├─ icon.svg            # app icon
│  └─ courses/page.tsx    # header, hero, study-load ticket, footer
├─ components/
│  ├─ Planner.tsx         # enroll/drop state, persistence, toasts
│  ├─ CourseCard.tsx      # course entry + enroll toggle
│  ├─ ActiveLoad.tsx      # progress ring, status, enrolled list
│  ├─ Confetti.tsx        # lightweight canvas celebration
│  └─ icons.tsx           # inline SVG icon set
└─ lib/
   └─ courses.ts          # catalog, current load, unit-limit rules
```

## Customizing the catalog

Edit `src/lib/courses.ts`. Each course needs an `id`, `code`, `title`, `units`,
`description`, `schedule`, `tags`, an `accent` (`terracotta` | `ochre` |
`sage` | `clay`), and an `icon`. `currentLoad` controls which courses start
enrolled, and `MIN_UNITS` / `MAX_UNITS` hold the unit rules.

> **Note on the imported load:** the per-subject unit values visible in the
> portal screenshot add up to 15, while the printed total reads 19.0. The
> planner uses the per-subject values, so it shows 15. If any subject has
> different units, update its `units` value in `src/lib/courses.ts`.