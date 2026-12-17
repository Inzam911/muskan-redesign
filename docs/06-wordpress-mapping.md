# 06 · WordPress implementation plan (staging first)

**Principle:** everything is *added beside* the current site. Nothing existing is deleted, disabled, renamed or overwritten. Every step runs on a **fresh staging copy** first and needs the owner's approval plus a verified backup before it reaches production.

## 0. Preconditions (owner)

1. A full backup of the live site (files + database) that the owner has downloaded and confirmed. This audit has no access to backups and does **not** claim one exists.
2. A fresh staging clone of *live*. The existing `staging.muskanarabic.com` runs a different front-end and has no payment methods, so it does not reflect live.
3. A WordPress admin account on staging for the implementer.

## 1. Theme layer

- Create a **child theme** `muskan-child` of Hello Elementor. The parent theme is not modified or switched away from.
- The child theme carries `tokens.css`, `site.css`, `app.js` and the templates below.
- `theme.json` in the child exposes the colour, font and spacing tokens to the block editor, so content editors pick from the palette.
- Fonts: copy `assets/fonts/` into the child theme (Hind Siliguri + Al Qalam, both supplied by the academy) and enqueue `tokens.css`; no Google Fonts request is needed.

## 2. Content model

| What | WordPress object | Notes |
|---|---|---|
| Course | New CPT `mk_course` (public, `has_archive: courses-archive` → final slug decided by the owner so `/courses` keeps working) | Registered in a small site plugin `muskan-core`, not in the theme, so content survives theme changes |
| Course category | New taxonomy `mk_course_cat` with terms short / long / personal / recorded | |
| Course fields | Custom fields (ACF or native `register_post_meta`) per [04-course-schema](04-course-schema.md) | Conditional fields: price fields switch on `price_mode`; recorded fields show when `delivery = recorded` |
| Validation | `save_post_mk_course` checks: amount > 0 for paid modes, `wcId` exists when enrol kind = cart, `regular > amount` when regular is set | A failed check blocks publish with an admin notice |
| Course ↔ product | Meta `_mk_wc_product` = existing product ID (2651, 2580, 2585, …) | Prices read from Woo at render time, so there is no second price to maintain |
| Teacher | CPT `mk_teacher` (name, role, photo, bio, link) | |
| Book | **Existing** Woo products | Add meta `_mk_sample_pdf`, attribute পৃষ্ঠা |
| FAQ | CPT `mk_faq` + taxonomy `mk_faq_group` | Group names match the live FAQ |
| Review | CPT `mk_review` (text, name, location) | Text only |

## 3. Templates (child theme)

| Template | Renders | Preview equivalent |
|---|---|---|
| `front-page.php` (or a block pattern set) | Home sections in the order of `index.html` | `index.html` |
| `archive-mk_course.php` | Filterable course grid | `courses.html` |
| `single-mk_course.php` | Detail template | `course.html` |
| `template-parts/course-card.php` | The single CourseCard | `courseCard()` in `app.js` |
| `template-parts/book-card.php` | BookCard | `bookCard()` |
| `woocommerce/` overrides | **None at first.** Cart, checkout and my-account keep the current WooCommerce templates; only CSS tokens are applied | — |

## 4. Migration of course content

1. Create the 16 `mk_course` records from `assets/js/data.js` (the data already matches the schema).
2. Resolve every item in [07-missing-and-conflicts](07-missing-and-conflicts.md) with the owner before publishing.
3. Keep all 16 `/course-*.html` files in place. After sign-off, add 301 redirects `/course-<slug>.html` → `/course/<slug>/` with the Redirection plugin or server rules, then test each one.

## 5. Switching the homepage

The current homepage (page 2425, Elementor canvas SPA) is **not edited**. A new page "Home (redesign)" is built. On the go-live day the owner changes *Settings → Reading → Homepage* to it. Rolling back means switching that setting back to page 2425.

The SPA sub-routes (`/books`, `/faq`, `/payment`, …) are served by the old page today. They must keep resolving, either by keeping the old page reachable for those routes or by creating real pages with the same slugs **before** the homepage switch. That decision is the owner's (R-03).

## 6. Things that stay exactly as they are

WooCommerce settings, the payment gateways `ccd_*`, products and IDs, orders, customers, coupons, emails, `/cart/`, `/checkout/`, `/my-account/`, PixelYourSite events, Jetpack, LiteSpeed, `mk-books.js` (until the bookshop is rebuilt and approved), `mk-i18n.js`, staging site, and orphan legacy pages and posts.

## 7. Go-live checklist (production, owner-run)

- [ ] Verified backup downloaded
- [ ] Staging sign-off on all pages at all 10 viewports, light and dark
- [ ] One test order per gateway on **staging**, then cancelled
- [ ] Redirect list tested (all 16 course URLs)
- [ ] Pixel events fire (AddToCart, InitiateCheckout, Purchase) on staging
- [ ] LiteSpeed cache purged after deploy
- [ ] Rollback steps written down (homepage setting back to page 2425; deactivate child theme)
