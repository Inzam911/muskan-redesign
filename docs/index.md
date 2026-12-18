# মুসকান এরাবিক একাডেমি · রিডিজাইন প্রিভিউ ডকুমেন্টেশন

Preview: [home](../) · [all courses](../courses.html) · [course detail example](../course.html?c=diploma-arabic)

**No production changes made.** The live site was not modified. Purchase and enrol buttons in the preview lead to the existing live pages.

## Deliverables (Master Brief)

| # | Deliverable | Where |
|---|---|---|
| 1 | Preview URL | https://inzam911.github.io/muskan-redesign/ |
| 2 | Desktop screenshots | `screenshots/full/home-desktop-1440-*.jpg`, `screenshots/viewports/*-1440x900.jpg`, `*-1366x768`, `*-1280x800` |
| 3 | Tablet screenshots | `screenshots/full/home-tablet-768-*.jpg`, `screenshots/viewports/*-1024x768.jpg`, `*-768x1024` |
| 4 | Mobile screenshots | `screenshots/full/home-mobile-390-*.jpg`, `screenshots/viewports/*-430x932` … `*-320x700` |
| 5 | Light and dark previews | Every screenshot exists in both; add `?theme=dark` to any preview URL |
| 6 | Design tokens | [03 Design system](03-design-system.md) · `assets/css/tokens.css` |
| 7 | Course schema | [04 Course schema](04-course-schema.md) · `schema/course.schema.json` |
| 8 | Course card and detail templates | [04](04-course-schema.md) · `assets/js/app.js` · `course.html` |
| 9 | Book schema and template | [05 Book schema](05-book-schema.md) · `schema/book.schema.json` |
| 10 | Content inventory | [01 System audit](01-system-audit.md) |
| 11 | Missing / conflicting information | [07](07-missing-and-conflicts.md) |
| 12 | WordPress mapping | [06](06-wordpress-mapping.md) |
| 13 | Completion checklist | [08 §4](08-qa-report.md) |
| 14 | Feature Preservation Register | [02](02-feature-preservation-register.md) |
| 15 | URL / route map | [01](01-system-audit.md) |
| 16 | Commerce & payment inventory | [01](01-system-audit.md) (no secrets) |
| 17 | Regression test report | [08 §1](08-qa-report.md) |
| 18 | Data preservation report | [08 §3](08-qa-report.md) |
| 19 | Risk & missing-access report | [07](07-missing-and-conflicts.md) |
| 20 | "No production changes made" | [08 §6](08-qa-report.md) and this page |

## Change log

- 2026-12-18: New pages: `support.html` (gift, scholarship and donation), `account.html` (student account / login preview) and `receipt.html` (money-receipt preview), with page heroes across the new-design content pages. Cart lives inside `assets/js/app.js` (there is no separate `cart.html`). Added the Bangla QR and academy logo images (`assets/img/bangla-qr.jpg`, `assets/img/logo.png`) and updated the design-system documentation ([03](03-design-system.md)).

- 2026-12-18: Small fixes after a completeness audit: academy name spelling unified to "মুসকান এরাবিক একাডেমি" in `teacher.html` and `about.html`; dark-mode CTA band secondary buttons (email/phone on `teacher.html`) are readable again — the gradient-palette CTA colour rule no longer overrides `.btn--secondary`. Screenshots added for support, account, receipt and teacher pages (desktop 1440 and mobile 390, light and dark) in `screenshots/full/`. See the 2026-12-18 addendum in [08 QA report](08-qa-report.md).

- 2026-12-17: Arabic Literature and Diploma pages filled from the owner's syllabus booklet (audience, eligibility, syllabus with Arabic titles, schedule, fees, extras, notes). New home section "কোন কোর্সটি আপনার জন্য?" with a one-question decision and a detailed difference table; slide 3 links to it; course pages link to each other (D-21). Floating scroll-arrow and WhatsApp buttons.

- 2026-12-17: Owner decision: gradient palette is the default and the site opens in night mode; day mode (white) is one tap away (D-20).

- 2026-12-17: Hero is now a 7-slide overview (academy, short live, long-term, personal, recorded, books, level test), designed mobile-first. Add `?slide=N` to open a given slide.
- 2026-12-17: Home reworked to be clean and factual (who we are, courses, books, about, reviews, FAQ, contact). Self-hosted the academy's Hind Siliguri (June 2025) and Al Qalam fonts.
