# 03 · Design system & tokens

Source of truth: [`assets/css/tokens.css`](../assets/css/tokens.css). Components use only these variables.

## Character

A premium educational institution, not an app. That means:
- generous whitespace and a calm two-colour palette (teal + deep green) on warm white;
- gold only as a small accent (Arabic eyebrow in the CTA, "পূর্ণ সেট" label);
- no gradients, glassmorphism, blobs, heavy shadows or multi-coloured cards;
- one shortcut navigation only (the old duplicate icon row is removed).

## Default (owner decision 2026-12-17)

The site opens with the **গ্রেডিয়েন্ট** palette in **night mode**. Visitors can switch to day mode (white) with the theme button; the choice is remembered (`mk-theme-v2`). The owner decided on 2026-12-17 to keep all three palettes (গ্রেডিয়েন্ট, ক্লিপিও, টিল) on the real site so visitors can choose; গ্রেডিয়েন্ট stays the default. The teal tables below document the original Master Brief palette (`?palette=teal`). See D-20.

## Colour

| Token | Light | Dark | Use |
|---|---|---|---|
| `--c-bg` | `#F8FAF8` | `#0F1918` | Page background |
| `--c-surface` | `#FFFFFF` | `#172725` | Cards, header, footer |
| `--c-elevated` | `#FFFFFF` | `#1D302D` | Raised surfaces |
| `--c-soft` | `#EDF5F2` | `#132220` | Alternate section background, badges |
| `--c-text` | `#172B27` | `#EDF3EF` | Body text |
| `--c-muted` | `#5E6E67` | `#A6B5AE` | Secondary text. The brief's `#687871` was darkened slightly to keep AA (≥4.5:1) on `--c-soft` |
| `--c-teal` | `#0E7C86` | `#35A3A1` | Primary buttons, icons |
| `--c-teal-ink` | `#0B6770` | `#5CC3BF` | Teal used as text (links, eyebrows) at AA contrast |
| `--c-deep` | `#0B5149` | `#0B5149` | Brand mark, CTA band, button hover |
| `--c-border` | `#E4EBE7` | `#2B3D39` | Hairlines |
| `--c-gold` / `--c-gold-ink` | `#C6A15A` / `#765A22` | `#D2B36C` | Small accents only |

Contrast checks (WCAG 2.1):

| Pair | Ratio | Result |
|---|---|---|
| `#172B27` on `#F8FAF8` (body text) | 14.19:1 | AAA |
| `#5E6E67` on `#FFFFFF` (muted text) | 5.38:1 | AA |
| `#5E6E67` on `#EDF5F2` (muted on soft section) | 4.85:1 | AA (the brief's `#687871` gives 4.20, a fail) |
| White on `#0E7C86` (primary button) | 4.95:1 | AA |
| `#0B6770` on `#EDF5F2` (badge, eyebrow) | 5.94:1 | AA |
| `#765A22` on gold tint (gold badge) | 5.6:1 | AA |
| `#EDF3EF` on `#0F1918` (dark body) | 15.92:1 | AAA |
| `#A6B5AE` on `#172725` (dark muted) | 7.27:1 | AAA |
| `#06201E` on `#35A3A1` (dark primary button) | 5.6:1 | AA |
| `#5CC3BF` on `#172725` (dark links) | 7.4:1 | AAA |

Ratios were computed with the WCAG 2.1 relative-luminance formula.

## Typography

| Token | Value | Notes |
|---|---|---|
| `--f-bn` | Hind Siliguri 400/500/700 (v1.001, June 2025, supplied by the academy, OFL) | Self-hosted: `assets/fonts/hind-siliguri-*.woff`, subset to Bangla + Latin |
| `--f-ar` | "Al Qalam" (Al Qalam Quran Majeed Web v2.00, supplied by the academy) → Noto Naskh Arabic | Self-hosted: `assets/fonts/al-qalam.woff`, subset to Arabic ranges; `unicode-range` keeps it to Arabic text only |
| H1 | `clamp(34px … 58px)` | 58px desktop, about 44px tablet, 34–38px mobile |
| H2 | `clamp(27px … 38px)` | |
| H3 | `clamp(20px … 22px)` | |
| Body | `clamp(16px … 17px)`, line-height 1.65 | |
| Lead | `clamp(17px … 19px)` | |
| Arabic | line-height 2.1 | Room for harakat |

## Spacing, layout and grid

- 8px scale: `--s-1` (4) up to `--s-12` (112).
- Container `--max: 1220px`. Gutter is `clamp(18px, 4vw, 40px)`.
- Section rhythm is `clamp(56px, 7vw, 104px)`: about 104px on desktop, 64–80px on tablet, 56px on mobile.
- Grid gap is `clamp(16px, 2vw, 24px)`.

## Breakpoints

| Width | Change |
|---|---|
| ≥ 1220px | Full nav visible |
| < 1220px | Nav collapses into a side drawer (no bottom tab bar) |
| < 1024px | Hero stacks; courses 2 columns; books 3 columns; footer 3 columns |
| < 768px | Books 2 columns; steps stack; CTA stacks; account and EN move into the drawer |
| < 640px | Courses 1 column; trust strip stacks; hero buttons go full width |
| < 375px | Theme toggle moves into the drawer |
| < 360px | Books 1 column; footer 1 column |

Radius: large surfaces 16, cards 14, buttons 10, small controls 8.
Shadow: cards get `0 1px 2px` at most; only the drawer gets the soft "pop" shadow.

## Components

| Component | Class | Used for |
|---|---|---|
| Button | `.btn --primary/--secondary/--sm/--block` | All CTAs; min-height 48px (42px small) |
| Badge | `.badge`, `.badge--gold` | Course type label, bundle label |
| Segmented filter | `.filter` + `aria-pressed` buttons | Course category filter |
| CourseCard | `.ccard` | One component for every course (see [04](04-course-schema.md)) |
| BookCard | `.bcard` | Every e-book |
| Bundle | `.bundle` | Book sets |
| Teacher card | `.tcard` | Academy section, course detail |
| Steps | `.steps` | Level test (Bengali numerals via CSS counter) |
| FAQ | `.faq details/summary` | Native accordion, keyboard accessible |
| Drawer | `#drawer` | Mobile and tablet nav; Esc closes it and focus returns to the trigger |

## Motion and accessibility

- Transitions are limited to colour and border (150–200ms). `prefers-reduced-motion` removes them.
- `:focus-visible` gives a 2px teal outline on every interactive element.
- A skip link is the first element on the page. The language toggle updates `lang`.
- All images have `alt` text. Decorative SVGs carry `aria-hidden`.
- Every non-hero image uses `loading="lazy"`. The hero image is preloaded with `fetchpriority="high"`.

## Hero slider

One `.slider` with seven `.slide` items stacked in one grid cell (height = tallest slide, so nothing jumps). Fade 450ms, autoplay every 6s; pauses on hover, keyboard focus, hidden tab, or the pause button; no autoplay under `prefers-reduced-motion`. Mobile first: image on top, text below, two equal buttons; from 1024px text and image sit side by side. Arabic lines in slides use Al Qalam. In WordPress each slide maps to a repeater row (label, heading, text, button, image or Arabic line).

## Alternative palette: "Clipio" (for comparison)

The first preview's colours, kept flat (its pastel gradients are left out, as the brief forbids gradients). Only colour tokens change; type, spacing, radius and components are identical. Open any page with `?palette=clipio` (or `?palette=teal` to go back), or use the টিল / ক্লিপিও switch in the preview bar; the choice is remembered.

| Token | Light | Dark |
|---|---|---|
| `--c-bg` | `#FFFFFF` | `#0B0D13` |
| `--c-soft` | `#F6F7F9` | `#10131B` |
| `--c-surface` | `#FFFFFF` | `#131722` |
| `--c-text` | `#0D0F14` | `#F2F3F7` |
| `--c-muted` | `#5D636F` | `#9AA1AE` |
| `--c-teal` (accent) | `#2B63F0` | `#5B8CFF` |
| `--c-teal-ink` | `#1F55E0` | `#86A8FF` |
| `--c-deep` | `#070B18` | `#161C30` |
| `--c-border` | `#E8EAEF` | `#232836` |

## Default palette: "গ্রেডিয়েন্ট" (first preview's look)

`?palette=gradient` (or the গ্রেডিয়েন্ট button). Clipio colours plus the first preview's effects: dark navy header and hero with a blue/violet glow, pastel gradient tiles (course fallback covers, level band, book panel), soft gradient section backgrounds, glowing CTA box. The owner chose this as the default on 2026-12-17, waiving the Master Brief's "no gradients / no glass" rule (D-20).

## Floating buttons (added 2026-12-17, owner request)

Bottom right on every page, above the page content (z-index below the mobile menu):
- **Scroll button** (to the right of the WhatsApp pill, same row): 34px frosted-glass circle with a thin chevron and a fine blue ring that fills with scroll progress; the chevron flips up or down: points down ("সবার নিচে যান") while scrolling down or near the top, and up ("সবার উপরে যান") while scrolling up or near the bottom. Click scrolls smoothly (instantly under reduced motion). Hidden on very short pages.
- **WhatsApp pill**: very small (26px), site-blue gradient, label in two lines: "যেকোনো প্রয়োজনে" small and thin on top, "হোয়াটসঅ্যাপ করুন" 9px bold below (owner asked for smaller and site colours). Its link is filled from the site's WhatsApp setting (`data-wa`), so the number is not repeated in markup.
The footer has extra bottom padding so the buttons never cover footer text.

## "কোন কোর্সটি আপনার জন্য?" (one-year tracks)

Home section right after the slider (`#which-course`), rendered from `MK_TRACKS` in data.js:
two cards (Arabic Literature: "আরবি জানা থাকলে"; Diploma: "শূন্য থেকে শুরু") with duration, days and monthly fee; a one-question decision (finished "এসো আরবি শিখি" or equivalent? yes → Literature, no/unsure → Diploma or the level test); and a detailed difference table that becomes stacked labelled blocks under 768px. Both course pages show a short hint box linking to the other course and to this section. Slide 3 links here.

## Course page: structured info (one-year courses)

Optional data fields render as structured blocks instead of plain lists: `reqTable` (background → minimum eligibility table), `syllabus` (term cards, each with a numbered book table in Arabic, title and volume/author split on " – ", plus the private-reading list or chips), `weekDays`/`weekTime` (7-day strip with class days highlighted), `feeTable`/`feeNote` (item, amount, detail). On mobile, tables collapse into compact rows. Courses without these fields keep the plain lists.

## Arabic font everywhere (owner rule, 2026-12-17)

Any Arabic character on the site, even a single letter, renders in Al Qalam. `--f-bn` starts with "Al Qalam", whose @font-face is limited by `unicode-range` to Arabic blocks, so Bangla and Latin text fall through to Hind Siliguri while Arabic inside any text uses Al Qalam. ZWJ/ZWNJ are left out of the range so Bangla conjuncts are not affected. Book lists on course pages use tiles (number, Arabic title, volume/author below), and lists on the one-year course pages use aligned icon cards.

## Theme switch animation

Same effect as the live site: clicking the day/night button reveals the new theme in a circle that grows from the button to cover the screen (View Transitions API, 700 ms, ease-in-out). Browsers without the API, and visitors with reduced motion, get an instant switch.

## Colour picker for visitors (owner decision, 2026-12-17)

All three palettes stay on the site; visitors choose and the choice is remembered (`mk-palette-v2`). গ্রেডিয়েন্ট is the default.
- Desktop and tablet (768px and up): a round three-colour button left of the theme button opens a small menu, "ওয়েবসাইটের রং", with গ্রেডিয়েন্ট / ক্লিপিও / টিল; the current one has a dot. Closes on outside click or Esc.
- Mobile: the same three choices are swatch cards in the menu drawer, above the EN / theme buttons. The header gets no extra icon, so it does not crowd.
- Changing colour uses the same circular reveal as the theme switch, starting at the chosen swatch.
- Each palette works in day and night mode (6 combinations). Course posters and photos do not change colour.
- The preview bar's colour buttons are a preview-only extra and go away with the bar at launch.

## Homepage v3 (Master Brief §6 / Phase 4 refinement, 2026-12-18)

Order: hero (with trust strip) → moving subject strip → courses → "which one-year course" → level test → books → recorded courses & free resources → about & teachers → reviews → FAQ → contact CTA. Section backgrounds alternate plain / soft.
- **Hero:** fixed introduction on the left (Arabic eyebrow تَعَلَّمِ اللُّغَةَ الْعَرَبِيَّةَ, academy name as H1, factual description, "কোর্স দেখুন" + "ফ্রি লেভেল টেস্ট দিন", one trust line). On the right is one programme showcase card that rotates through 5 slides (live courses, one-year courses, personal, recorded, books), with a counter, dots, prev/next and pause. Desktop is two columns. Tablet and mobile stack in the order eyebrow → headline → text → CTA → visual, all centred.
- **Trust strip:** 4 verified facts (16 courses, 28 e-books, 6 years, free level test) at the bottom edge of the hero; 2×2 on mobile, 4 across from 768px.
- **Level test:** panel with heading "কোথা থেকে শুরু করবেন বুঝতে পারছেন না?" and 3 numbered steps; horizontal from 768px, vertical with a connecting line on mobile.
- **Recorded & free:** a recorded-course list rendered from course data (`[data-recorded]`: title, lessons, price; first 4), plus a free-resource panel linking to live `/free`.
- The one-year comparison table starts closed on the home page.
- The owner's earlier rule wins over brief §6.1: the H1 stays the academy name, not the "গোছানো পদ্ধতিতে আরবি শিখুন" slogan.

## Motion (owner request, 2026-12-18, Clipio-style)
- "আরবি শিখলে যা পাবেন" band under the hero: two pill strips with line icons, the first moving right→left (55 s), the second left→right (62 s); both pause on hover. Screen readers get one plain list of the 11 benefits. (This replaced the earlier single subject strip.)
- Scroll reveal: section heads, cards and panels rise 26px and fade in once; cards in a grid follow each other 90 ms apart.
- Hero: text rises in on load; the active showcase image zooms slowly, and its caption rises with each slide change.
- Cards lift 4px on hover (pointer devices only).
- All motion is off under `prefers-reduced-motion`; content is visible without JavaScript.

## Course guide (owner request, 2026-12-18)
- A compass button (38px, bottom-left; gentle wiggle plus a pulse ring) and a hero link "কোন কোর্স আপনার জন্য?" both open a small chat-style panel.
- It asks up to 4 questions: goal, prior Arabic, how to learn, and (for live) how long.
- After each answer the page moves to the matching part: course filter, level test or books. At the end it lists the suggested courses and highlights their cards.
- Suggestions are fixed rules over `MK_COURSES`, using each course's own description. Nothing is stored or sent.
- On mobile it is a bottom sheet, and the WhatsApp and scroll buttons hide while it is open. Motion is off under reduced-motion.
