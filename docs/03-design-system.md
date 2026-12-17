# 03 · Design system & tokens

Source of truth: [`assets/css/tokens.css`](../assets/css/tokens.css). Components use only these variables.

## Character

A premium educational institution, not an app. That means:
- generous whitespace and a calm two-colour palette (teal + deep green) on warm white;
- gold only as a small accent (Arabic eyebrow in the CTA, "পূর্ণ সেট" label);
- no gradients, glassmorphism, blobs, heavy shadows or multi-coloured cards;
- one shortcut navigation only (the old duplicate icon row is removed).

## Default (owner decision 2026-12-17)

The site opens with the **গ্রেডিয়েন্ট** palette in **night mode**. Visitors can switch to day mode (white) with the theme button; the choice is remembered (`mk-theme-v2`). The teal tables below document the original Master Brief palette, which is kept only for comparison (`?palette=teal`). See D-20.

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
- **Scroll arrow** (44px circle): points down ("সবার নিচে যান") while scrolling down or near the top, and up ("সবার উপরে যান") while scrolling up or near the bottom. Click scrolls smoothly (instantly under reduced motion). Hidden on very short pages.
- **WhatsApp pill**: green, with the small two-line label "যেকোনো প্রয়োজনে / হোয়াটসঅ্যাপ করুন". Its link is filled from the site's WhatsApp setting (`data-wa`), so the number is not repeated in markup.
The footer has extra bottom padding so the buttons never cover footer text.

## "কোন কোর্সটি আপনার জন্য?" (one-year tracks)

Home section right after the slider (`#which-course`), rendered from `MK_TRACKS` in data.js:
two cards (Arabic Literature: "আরবি জানা থাকলে"; Diploma: "শূন্য থেকে শুরু") with duration, days and monthly fee; a one-question decision (finished "এসো আরবি শিখি" or equivalent? yes → Literature, no/unsure → Diploma or the level test); and a detailed difference table that becomes stacked labelled blocks under 768px. Both course pages show a short hint box linking to the other course and to this section. Slide 3 links here.
