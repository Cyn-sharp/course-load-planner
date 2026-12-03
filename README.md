# CourseLoad — Course Load Planner

A warm, editorial course load planner for a calmer enrollment day. It shows
seven subjects from the CIT-U study load, lets you start with an empty plan or
load the screenshot-based current plan, and keeps track of your units against
the 15–24 sweet spot.

## What it does

- **Start with a plan** — cards begin unenrolled. Use **Load current load** to
  add all seven screenshot-based subjects at once, or build a plan course by
  course.
- **Enroll / drop courses** — every card toggles your active load instantly.
- **Live unit tracking** — an animated progress ring shows total units against
  the 24-unit ceiling, with a clear status: empty, light, balanced, or
  overloaded.
- **Smart feedback** — toast notifications, an enrolled-course sidebar with
  quick drop buttons, and a small celebration when you reach a balanced load.
- **Persistent plans** — your selection is saved to `localStorage`, so a refresh
  never loses your changes. Reset clears everything in one click; loading the
  current load restores the seven-subject plan.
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
│  └─ courses/page.tsx    # header, hero, course .map(), ticket, footer
├─ components/
│  ├─ EnrollmentContext.tsx # shared load + localStorage persistence
│  ├─ Planner.tsx         # summary, unit status, toasts, bulk actions
│  ├─ CourseCard.tsx      # course entry + local Boolean enroll state
│  ├─ ActiveLoad.tsx      # progress ring, status, enrolled list
│  ├─ Confetti.tsx        # lightweight canvas celebration
│  └─ icons.tsx           # inline SVG icon set
└─ lib/
   └─ courses.ts          # catalog, current load, unit-limit rules
```

## Interaction and personal feature (rubric notes)

The Server Component at `src/app/courses/page.tsx` maps the course catalog into
cards. It passes each card its course fields as props and gives it a stable
`key={course.id}`. `.map()` returns a new array of `CourseCard` elements; React
uses each key to match a rendered card to its course if the list changes.

Each `CourseCard` is a Client Component (`"use client"`) because it uses
`useState` and responds to browser clicks. Its Boolean state starts with
`useState(false)`. Clicking the button flips that value, so its label changes
between **Enroll Now** and **Enrolled (Click to Drop)**. The card publishes the
change to the shared enrollment context; the planner then updates the unit
count, status, sidebar and saved plan. `EnrollmentContext` also uses browser
`localStorage`, so the provider reads and writes storage in effects/events,
not during server rendering.

The app's personal feature is live load tracking: it totals enrolled course
units, classifies the load as empty/light/balanced/over-limit, and gives the
student feedback as the plan changes. The total is derived from the enrollment
map; the 15-unit minimum and 24-unit maximum come from `src/lib/courses.ts`.
The current-load button, reset, quick-drop controls and persistence make the
feature practical to test as well as demonstrate.

**Suggested manual test:** click **Load current load**, confirm the displayed
total, drop a course from either its card or the Active Load list, verify the
unit total and label update, reload to confirm persistence, then use **Reset**
and check that the load is empty. The build and lint checks do not replace a
live deployment test.

> For a graded submission, rewrite these explanations in your own voice and
> include your actual deployment URL and testing observations. Disclose AI
> assistance accurately; do not claim a public deployment or phone test that
> has not happened.

## Customizing the catalog

Edit `src/lib/courses.ts`. Each course needs an `id`, `code`, `title`, `units`,
`description`, `schedule`, `tags`, an `accent` (`terracotta` | `ochre` |
`sage` | `clay`), and an `icon`. `currentLoad` is the set applied by the
**Load current load** button, and `MIN_UNITS` / `MAX_UNITS` hold the unit rules.

> **Note on the imported load:** the per-subject unit values visible in the
> portal screenshot add up to 15, while the printed total reads 19.0. The
> planner uses the per-subject values, so it shows 15. If any subject has
> different units, update its `units` value in `src/lib/courses.ts`.