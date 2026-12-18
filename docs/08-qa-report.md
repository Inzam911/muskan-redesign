# 08 · QA, regression and data-preservation report

Date: 2026-12-17 · Environment: local static server (127.0.0.1) and GitHub Pages preview. Browser: Chromium (in-app pane and headless Chrome).

Nothing here was run against the live WordPress admin, the database or a payment gateway. Rows that would need that access are marked **Not tested — access/environment required**.

## 1. Regression tests

| # | Check | How | Result |
|---|---|---|---|
| 1 | All 16 courses have the required fields (title, slug, category, delivery, price, enrol) | Script over `MK_COURSES` | Pass (16/16) |
| 2 | Pricing rules: no ৳০, old price only when higher than current, invalid price hides the price row | Script + page text search for "৳০" | Pass |
| 3 | Enrol links: cart links end in the Woo product ID (2651, 2580, 2585); WhatsApp links carry the live message format | Script | Pass (16/16) |
| 4 | Course detail page renders for every slug (`course.html?c=…`), title matches, buy button present, no horizontal scroll at 390px | 16 iframes | Pass (16/16) |
| 5 | Course filter counts: all 16 · short live 4 · long 3 · personal 1 · recorded 8 | Click each filter | Pass |
| 6 | Language toggle swaps nav to English and back | Click toggle | Pass |
| 7 | Theme toggle (light/dark), stored in `localStorage` key `mk-theme`; `?theme=` override for screenshots | Manual + screenshots | Pass |
| 8 | Mobile drawer opens and closes, Esc closes, focus returns to the menu button, closes on resize ≥1220px | Manual | Pass |
| 9 | No console errors on home, courses, course detail | Console | Pass |
| 10 | All images load (course posters, book covers, bundle covers, teacher photos) | `naturalWidth` check in browser | Pass |
| 11 | Fonts load: Hind Siliguri 400/500/700 and Al Qalam | `document.fonts` | Pass |
| 12 | Links to live routes return HTTP 200: `/payment`, `/my-account/`, `/cart/`, `/books`, `/faq`, `/free`, `/teacher`, `/reviews`, `/about`, `/gallery`, `/scholarship`, `/personal`, `/policy`, `/newsletter`, sample PDFs, covers | `curl -I` | Pass |
| 13 | Level test link | Staging `/level/` returns 200; live `/level` is 404 (D-01) | Pass on staging; live route missing |
| 14 | No `href="#"` left after scripts run | DOM scan | Pass |
| 14a | Hero slider: 7 slides, prev/next, dots, pause/play, keyboard arrows, swipe, pauses on hover/focus, no autoplay with reduced motion; hidden slides are `aria-hidden` and their links leave the tab order | Manual at 390px and 1440px, light and dark | Pass |
| 15 | Add to cart on live (`?add-to-cart=`) | Would create a live cart session | **Not tested — access/environment required** |
| 16 | Checkout, payment methods (bKash, Nagad, Rocket, Upay, bank) | Would need a real or test order | **Not tested — access/environment required** |
| 17 | Student login / `my-account` dashboard, downloads, enrolments | Needs a student account | **Not tested — access/environment required** |
| 18 | Bookshop cart sync to the Store API (`muskan_bk_cart_v2`) | Lives in the current live app, not in this preview | **Not tested — access/environment required** |
| 19 | Meta Pixel / analytics events | Needs pixel access | **Not tested — access/environment required** |
| 20 | Order e-mails, webhooks, payment confirmations | Needs admin access | **Not tested — access/environment required** |

## 2. Responsive results (home page)

`sw` = page scroll width, `cw` = visible width; equal values mean no horizontal scroll.

| Viewport | Nav | Horizontal overflow | Screenshot |
|---|---|---|---|
| 1440×900 | Full menu | None | `screenshots/viewports/home-{light,dark}-1440x900.jpg` |
| 1366×768 | Full menu | None | `…-1366x768.jpg` |
| 1280×800 | Full menu | None | `…-1280x800.jpg` |
| 1024×768 | Drawer | None | `…-1024x768.jpg` |
| 768×1024 | Drawer | None | `…-768x1024.jpg` |
| 430×932 | Drawer | None | `…-430x932.jpg` |
| 390×844 | Drawer | None | `…-390x844.jpg` |
| 375×812 | Drawer | None | `…-375x812.jpg` |
| 360×800 | Drawer, compact header | None | `…-360x800.jpg` |
| 320×700 | Drawer, compact header, theme switch moves into the drawer | None | `…-320x700.jpg` |

Screenshots pin the slider to slide 1 (`?slide=1`). Full-page captures are in `screenshots/full/` (home at 1440, 768 and 390 in light and dark; course list; course detail). Headless Chrome sometimes leaves a lazy cover blank at the bottom of a very tall capture; the same covers load in a normal browser (row 10).

## 3. Data preservation report

| Data | What the preview does | Changed on live? |
|---|---|---|
| Pages, posts, slugs, permalinks | Read only; every link points at the existing live URL | No |
| WooCommerce products, prices, stock | Product IDs and prices copied read-only into `data.js` for display | No |
| Orders, customers, student accounts, enrolments | Not accessed | No |
| Coupons, bundles, downloadable files | Bundle 2488 linked by its existing add-to-cart URL; files not accessed | No |
| Payment settings and gateway credentials | Only the method names (from the public Store API) are listed; no numbers, IDs or keys are copied | No |
| Theme, child theme, plugins, custom code | Not accessed | No |
| Media library | Existing images hot-linked from the live site; nothing uploaded or deleted | No |
| Backups | Not available to this work; **no backup was taken or verified** | — |

## 4. Completion checklist (Master Brief §15)

| Item | Status |
|---|---|
| Real content only; no placeholders, fake prices, teachers or numbers | Done. Fields without data are hidden |
| Premium, calm look; one navigation row; no pills | Done. Gradients and the blurred header are back by owner decision (D-20) |
| Colour palette, light and dark | Owner chose the gradient palette as default with night mode first (D-20); teal kept for comparison |
| Hind Siliguri for Bangla, Al Qalam for Arabic | Done; both files supplied by the academy and self-hosted |
| Header: nav, language, theme, account, cart; drawer on mobile | Done |
| Home: slider (academy, short live, long-term, personal, recorded, books, level test), courses, level test, books, about & teachers, reviews, FAQ, contact | Done; reworked 2026-12-17 to be factual and mobile-first |
| One reusable course card; one course detail template | Done (`app.js` `courseCard`, `course.html`) |
| Course and book schemas | Done (`schema/`, docs 04 and 05) |
| 10 viewports, light and dark | Done (section 2) |
| WordPress mapping | Done (06) |
| Feature preservation register, route map, commerce inventory | Done (01, 02) |
| Missing / conflicting information and risks | Done (07) |
| Checkout, payments, accounts verified end to end | Not possible without access (rows 15–20) |

## 5. Acceptance checklist (Master Brief §19)

| Item | Status |
|---|---|
| No existing URL, slug, endpoint or form action changed | Met |
| No product, order, customer or file deleted or edited | Met |
| No secret, key, merchant ID or account number in code or reports | Met (checked: only public method names and the public WhatsApp/phone contact) |
| No live payment or order created | Met |
| Work only on the isolated preview | Met (GitHub Pages, `noindex`) |
| Every untested item reported as unverified | Met (section 1) |
| Backup status reported honestly | Met: no backup access, none claimed |

## 6. Confirmation

**No production changes made.** The live site muskanarabic.com, its WordPress admin, database, WooCommerce settings, payment configuration, plugins and theme were not modified in any way. All work is in the public preview repository and on GitHub Pages.

## 7. Addendum — 2026-12-18 completeness audit and small fixes

Environment: local static server + headless Chrome for the screenshot/CTA checks below (reduced-motion emulated so scroll-reveal content is visible in full-page captures; theme set with the site's own `?theme=light|dark`). The GitHub Pages preview home, teacher and support pages were also opened and loaded with styling. Nothing here was run against live WordPress, checkout or payment gateways.

| # | Check | How | Result |
|---|---|---|---|
| 1 | Root pages present | File listing | Pass — 16 pages: about, account, book-checkout, books, course, courses, enrol, faq, free, index, payment, policy, receipt, reviews, support, teacher. Cart is inside `assets/js/app.js`; there is no `cart.html` |
| 2 | Local references (href/src, CSS `url()`, JS page/asset strings) | Script audit over all pages | Pass — 535 local references, none broken. External links were not fetched in this addendum |
| 3 | Academy name spelling | Repo-wide grep for the old "আরবি" academy-name spelling after the fix | Pass — zero remaining; `teacher.html` and `about.html` now use "মুসকান এরাবিক একাডেমি" |
| 4 | Teacher CTA buttons readable, dark and light | Computed styles in headless Chrome + screenshot inspection (desktop 1440, mobile 390) | Pass — email/phone: `color: rgb(255, 255, 255)` on transparent background over the dark CTA band; WhatsApp unchanged: `rgb(7, 11, 24)` on `rgb(255, 255, 255)`. Both readable in the dark screenshots |
| 5 | New-page screenshots | Full-page captures, `screenshots/full/{support,account,receipt,teacher}-{desktop-1440,mobile-390}-{light,dark}.jpg` (16 files) | Done — no horizontal overflow at 1440px or 390px in either theme on the four pages; no console errors on support, account or receipt |
| 6 | Teacher portrait images in local screenshots | Retaken 2026-12-18 with request interception substituting local copies of the two portrait files (800×800) for the muskanarabic.com hotlink URLs; image load check + visual inspection of the captures | Pass — all 6 images on the page loaded (`naturalWidth` 800 for both portraits, desktop 1440 and mobile 390, light and dark); both teachers' portraits are visible in the jump cards and profile headers, and the dark-mode CTA buttons remain readable. No repo HTML/CSS was changed for the retake |
| 7 | Checkout, payments, student login, order e-mails | — | **Not tested** — unchanged from rows 15–20 above; account/receipt/support pages are previews, not wired to WooCommerce |
