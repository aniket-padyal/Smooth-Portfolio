# CLAUDE.md

## Read the whole code first
Before suggesting ideas or changing anything, read the entire codebase (skip `node_modules` and build output). Understand the components, page order, styles and animations, and how they connect. Then give Aniket a short overview and wait for him to choose a section.

## Ask before changing anything
Never edit, create, delete, install, commit, push or merge without Aniket's clear permission.

Before asking, explain:
- **What** will change, including the files
- **Why** it should change
- **What else** it could affect

Then wait for a clear yes. A yes covers only what was explained. If the plan changes, explain and ask again. Questions, ideas or silence are not permission.

## Project
This is Aniket's personal portfolio website. He is a self-taught frontend developer in Mumbai, looking to show creative frontend and animation work.

The current site is heavily inspired by someone else's. The goal is to make it his own by **reworking key sections**, not rebuilding the whole site.

## Stack
- React and Tailwind CSS
- Animation: GSAP, ScrollTrigger, Lenis (confirm in `package.json`)
- Frontend only. Do not add a backend.
- Match the language and file structure already in the code. Do not migrate to TypeScript or Next.js, or add a library, without asking first.

## Sections to rework
1. Intro card (floating ID-style card)
2. Scroll-reveal text
3. Horizontal marquee
4. Project gallery (pinned horizontal scroll, each card links to the live project)

Aniket has since widened this to the whole portfolio, so the Navbar, Expertise and Footer are included too. Follow the order in the roadmap below. Check the real component names and page order in the code before starting.

## Redesign roadmap
Work on the first unticked step. Tick a step (`[x]`) only after Aniket has approved it, then move to the next one. Fix each section's known bugs while redesigning it.

**Chosen look:** mostly light (off-white background, near-black text, lots of space), with dark project screens as the dramatic moment.

**Theme: Warm Paper.** Colors live in `src/index.css`; use the theme classes (`bg-bg`, `bg-surface`, `text-ink`, `text-muted`, `border-line`, `accent`), never fixed colors, except on the always-dark project screens.

| | Background | Surface | Text | Muted | Lines | Accent |
|---|---|---|---|---|---|---|
| Light | `#F8F6F2` | `#FFFFFF` | `#1C1917` | `#6B645C` | `#E4DFD6` | `#C2410C` |
| Dark | `#12110F` | `#1C1A17` | `#F5F2EC` | `#A39B90` | `#2E2A25` | `#FF7A3D` |

**Fonts:** Instrument Serif for headings (regular weight only, no bold) and Inter for everything else.

**Motion rules:** content fades and rises gently once, nothing loops without a reason, and animations switch off for `prefers-reduced-motion`.

**Light and dark mode:** a sun/moon button in the navbar. The site opens in light for everyone and remembers the visitor's choice. Project screens stay dark in both modes. Check every section in both.

**Pages:** Home (keeps the project gallery), What I Build (`/what-i-build`) and Get In Touch (`/get-in-touch`, email link and copy button, no form). Needs `react-router` and a `vercel.json` rewrite; ask Aniket before installing. Reset scroll and clean up ScrollTriggers between pages.

- [x] **Step 0: Quick fixes.** Real GitHub and LinkedIn links in the footer, Maestrino project in place of the placeholder, working menu links, lint errors
- [x] **Step 1: Design base.** Light and dark color sets, one accent, fonts, spacing and motion rules in the shared theme
- [x] **Step 2: Intro card.** New first screen with Aniket's own photo (or none) and one line about him
- [x] **Step 3: Navbar.** Simpler menu, logo readable on every background, sun/moon button, page links and basic page setup
- [x] **Step 4: Scroll text.** Aniket's own story and a new reveal
- [x] **Step 5: Marquee.** Calmer version, or merge or remove it
- [x] **Step 6: Expertise.** Cleaner layout, no text overflow on small phones
- [x] **Step 7: Project gallery.** Dark stacked screens, bigger visuals, compressed images, no project stories. Also build a simple What I Build page
- [x] **Step 8: Footer.** Simple closing and contact. Also build the Get In Touch page
- [x] **Step 9: Final check.** Speed, phones, reduced motion, page title and description, README
- [x] **Step 10: Journey.** A new section with Aniket's work journey as a timeline: first an intern at a firm, now full time at the same firm. Ask Aniket for the firm's name, job titles, dates, what he worked on, and where the section should go. Do not invent any of it
- [x] **Step 11: Small interactions.** Small, quiet interactions on the What I Build and Get In Touch pages. Suggest ideas with preview pictures first
- [x] **Step 12: Opening.** A short opening, not a loading screen: "aniket.dev" comes into focus, then glides into the logo's place while the intro card rises in. Plays on every load or refresh of Home, can be skipped, off with reduced motion
- [ ] **Step 13: Small screens.** One clean, consistent design on phones: shared rules for side margins, section spacing, headings and text sizes, easy-to-tap buttons. Desktop stays as it is

## Design direction: clean, Apple-like minimal
- Lots of whitespace, one clear focal point per screen
- Large, confident headings; short text
- Neutral base with at most one accent color
- One or two font families
- Motion is smooth, subtle and purposeful. Each animation should guide the eye or reveal content.
- Borrow the principles, not Apple's layouts or assets

## How we work: one section at a time
1. **Read** the current code for the section and explain briefly what it does.
2. **Suggest** 2 or 3 ideas. For each, say how it looks, how it moves, how hard it is, and how it differs from the current version.
3. **Ask** Aniket for his own ideas.
4. **Wait** until he picks one (or a mix). Write no code before that.
5. **Plan** the files you will change, then implement only that section.
6. **Explain** what changed in simple language, including any GSAP logic.
7. **Check** it with him before moving to the next section.

Start with an overview of the whole codebase, then ask which section to do first.

## Git and deployment
The site is **live on Vercel**, deployed from its GitHub repo. A push to the production branch (usually `main`) updates the live site.

- Never commit or push straight to the production branch.
- Start each section on its own branch from an up-to-date `main`, such as `redesign/intro-card`.
- Run the build before every commit.
- Commit only after Aniket approves the section, with a clear message.
- Push the branch and have him check the Vercel preview link on phone and desktop.
- Merge into `main` only when he says so, then check the live site.
- No force pushes. Never commit `.env` files or secrets.

## Making it original
- Do not recreate the reference site's signature layouts, animations, text or assets.
- If an idea is close to the current version, say so.
- Ask for Aniket's own content and stories. Do not invent projects, skills or experience.

## Code rules
- Small, readable components. Reuse what exists.
- Use Tailwind classes; keep colors and fonts in one shared theme.
- Clean up GSAP animations and ScrollTriggers (`useGSAP` or `gsap.context`).
- Keep a single Lenis instance, synced with ScrollTrigger.
- Animate `transform` and `opacity` where possible.
- Support mobile, tablet and desktop. Simplify pinned or horizontal scroll on small screens.
- Respect `prefers-reduced-motion`.
- Do not delete existing components or assets without asking.

## Done means
- The build runs with no errors and the browser console is clean
- Scrolling is smooth up and down, including after a resize
- Works on a phone-sized screen
- Aniket has seen it and approved it