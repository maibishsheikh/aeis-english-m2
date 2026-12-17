# Intellia360 AEIS — Website + Interactive Practice (Maths & English)

A single **Next.js 15** application that combines the Intellia360 AEIS marketing
homepage with an **interactive Primary 2 practice** area covering **both
Mathematics and English**. The practice modules share the homepage's design
system (deep purple / royal violet / lavender, Plus Jakarta Sans).

> **Scope & honesty note.** The practice area covers **selected** Primary 2
> Mathematics topics for learning and revision. It is **not** a complete Primary 2
> syllabus and **not** an official AEIS examination product. Topics such as
> fractions, money, measurement, time and picture graphs are **not yet** included.
> For AEIS specifically, the Primary admissions test assesses the level
> *immediately below* the one being applied for, so confirm the right level with
> official [MOE](https://www.moe.gov.sg) and [SEAB](https://www.seab.gov.sg)
> guidance. Please don't market this as an exact AEIS entrance-test course without
> a separately aligned track.

## What's in the app

| Route | Page |
| --- | --- |
| `/` | Intellia360 AEIS homepage (the main page) |
| `/learn` | Interactive practice dashboard (5 modules, progress) |
| `/learn/[topicId]` | Module introduction, objectives, learning steps |
| `/learn/[topicId]/simulate` | Interactive simulation for the module |
| `/learn/[topicId]/quiz` | 10-question quiz with feedback |

The homepage's **Mathematics** curriculum card and the **Practice** nav link both
lead into `/learn`.

### Mathematics modules (5)
1. **Numbers & Place Value** — base-ten blocks, regrouping (violet)
2. **Addition & Subtraction** — step-by-step regrouping + number line (blue)
3. **Multiplication & Division** — equal groups, fair sharing, grouping (amber)
4. **Shapes & Geometry** — 2D shapes, sides/corners, the five Primary 2 solids (teal)
5. **Patterns & Logic** — number/shape patterns, odd-one-out, logic puzzles (pink)

### English modules (6)
1. **Reading Comprehension** — illustrated short stories, WH questions, sequencing (violet)
2. **Vocabulary Builder** — picture-word match, synonyms/antonyms, category sort (pink)
3. **Grammar Garden** — parts-of-speech sorter, a/an/the, past/present/future (teal)
4. **Writing Workshop** — describe the picture, tap-to-order sentence builder, punctuation fixer (amber)
5. **Listening Lab** — browser speech synthesis plays short sentences, then pick the picture or type the number (blue)
6. **Speaking Corner** — hear a model, then speak via Web Speech Recognition (with self-assessment fallback) (pink)

Each module has an interactive simulation and a 10-question quiz — **110 questions**
in total, written in the style of Primary 2 practice items.

### Visual-first content
The English modules are illustration-heavy. The `<ModuleImage slug="…" />`
component shows the real image when present and a **labelled placeholder**
(with the slug) when missing, so content stays usable while images are being
produced. Every image slug lives in [`src/data/imagePrompts.ts`](src/data/imagePrompts.ts);
run `node scripts/gen-image-prompts.mjs` to regenerate
[`IMAGE_PROMPTS.md`](IMAGE_PROMPTS.md) with the full prompt sheet.

- Generated images go in `public/learn/images/{slug}.png`
- The house style keeps the whole set consistent: soft watercolour, warm
  friendly characters ages 6–9, clean uncluttered backgrounds, cheerful
  colours that pair with Intellia360's deep purple.

## Technology

- **Next.js 15** (App Router) + **React 19** + **TypeScript**
- **Tailwind CSS v4**
- **Framer Motion** for animation (respects `prefers-reduced-motion`)
- **Lucide React** icons
- **@fontsource/plus-jakarta-sans** — the brand font, self-hosted (no external
  font request, and no network needed at build time)

**Frontend-only.** There is no backend, API, database or login. Learning content
lives in `src/data/learn.ts`, and a learner's progress is saved in the browser's
`localStorage` (key `intellia360-p2-progress`). Clearing browser storage resets
progress; it is not synced across devices.

## Run locally

Requirements: Node.js 18.18+ (Node 20+ recommended) and npm.

```bash
npm install
npm run dev      # http://localhost:3000
```

Production build:

```bash
npm run build
npm run start
```

Deploys as a standard Next.js app (e.g. Vercel) with no extra configuration.

## Improvements in this version (from the review notes)

Implemented:
- **Rebuilt the whole app around the Intellia360 homepage** and re-themed every
  module, simulation and quiz to the brand design system.
- **Kinder quiz feedback** — a wrong answer first shows a hint and invites a second
  try; the correct answer and explanation are only revealed after a second miss.
  Results distinguish "first try" from "solved on retry".
- **Read-aloud** on questions and instructions for early readers (uses the
  browser's built-in speech synthesis; no audio files).
- **Accessibility** — large touch targets, visible keyboard focus, reduced-motion
  support, and AA-contrast colours.
- **Concrete → abstract framing** — each module shows the learning sequence
  (objects → picture → number sentence → your turn).
- **Multiplication & Division** now separates *multiply*, *share* and *group* as
  distinct modes, resetting state on change.
- **Geometry** now includes the five Primary 2 solids (cube, cuboid, cone,
  cylinder, sphere).
- **Honest scope note** shown in the practice area and documented here.

Recommended next (not yet built):
- Drag-and-drop base-ten manipulatives and learner-controlled regrouping.
- An interactive number line with a marker that hops by 1/2/5/10.
- One-by-one division by dragging items into groups.
- The remaining Primary 2 strands (fractions, money, measurement, time, graphs).
- Two-step word problems with part-whole and comparison bar models.
- Per-sub-skill assessment (e.g. place value vs renaming vs equal sharing).

## Project structure

```
src/
  app/
    layout.tsx            Root layout (font, metadata)
    page.tsx              Homepage
    globals.css           Design tokens + shared utilities
    learn/
      layout.tsx          Practice-area chrome
      page.tsx            Dashboard
      [topicId]/
        page.tsx          Module intro
        simulate/page.tsx Simulation host
        quiz/page.tsx     Quiz
  components/
    sections/ ui/ layout/ Homepage components (with a CTA added to Curriculum)
    learn/                TopicCard, ProgressBar, ReadAloud
    learn/simulations/    The five simulation components
  data/
    programme.ts          Homepage content
    learn.ts              Topics + 50 quiz questions
  hooks/useProgress.ts    localStorage progress
```
