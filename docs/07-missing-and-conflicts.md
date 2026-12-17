# 07 · Missing / conflicting information, risks & access

Each item needs an owner decision. The preview handles them the way described here, so nothing is guessed.

## Conflicts and gaps (D-)

| ID | Item | Evidence | Preview handling | Decision needed |
|---|---|---|---|---|
| D-01 | **Level test is 404 on live.** The live site links "লেভেল নির্ধারণ" to `/level`, which returns 404. A working test exists only on staging `/level/` | HTTP status 2026-12-17 | Level CTA links to staging `/level/` | Publish the level test on live, or approve linking to staging |
| D-02 | `/discount` is in the sitemap but returns 404; the SPA's discount section says no discount is running | sitemap + HTTP | Not linked | Remove from sitemap or restore the page |
| D-03 | **Spoken & Reading price.** The course page says ৳৩,০০০ for the first 10 (regular ৳৬,০০০). The homepage card says ৳৩,০০০. Woo product 2580 has regular 3000 and no sale | course page, Store API | Shows ৳৩,০০০ only; no struck-through ৳৬,০০০ | Confirm the regular price; if ৳৬,০০০, set it as the Woo regular price |
| D-04 | **Diploma and Literature** fees are admission ৳২,০০০ + ৳১,০০০ monthly, but Woo products 2584 and 2582 hold only 2000 and the monthly fee isn't represented. Cards on live use WhatsApp, not these products | Store API, course pages | `admission_monthly` price; WhatsApp enrol | Should enrolment use the products (admission only) or stay on WhatsApp? |
| D-05 | Product 2581 "প্রাকটিক্যাল আরবি কথোপকথন কোর্স (১ মাস)" vs the homepage card "ওয়ান-টু-ওয়ান … (প্রাইভেট গ্রুপ)" (also 1 month, ৳৩,০০০). The FAQ calls it "প্র্যাকটিক্যাল আরবি কথোপকথন (১ মাস)" | Store API, FAQ, card | Card title from the course page; WhatsApp enrol | Are they the same course? If yes, link product 2581 |
| D-06 | Product 2614 "ঐচ্ছিক ফির কোর্স" (৳৫০০) is not linked anywhere | Store API | Not shown | Keep it hidden, publish it, or archive it (not delete) |
| D-07 | Legacy products 1179 and 1168 duplicate কিসাস and হিকায়াত at different prices (200/100 vs 100) | Store API | Not used | Set them to private (do not delete; orders may reference them) |
| D-08 | The 8 recorded courses have no Woo products. Enrolment is WhatsApp only | course pages | WhatsApp enrol with the existing message | Create products later, or keep WhatsApp |
| D-09 | **Inconsistent enrol paths.** For Personal 1:1 and Spoken & Reading, the homepage cards go to `?add-to-cart=2585/2580` while their detail pages go to WhatsApp | homepage vs course pages | Detail page uses the cart link (as on the homepage card) | Pick one path per course |
| D-10 | `mk-books.js` hard-codes book prices that duplicate WooCommerce, and maps to Woo IDs by position (only 2593 carries an explicit `wc` id). Any reorder or price change can drift | `mk-books.js` | Preview prices taken from Woo | Make Woo the single source when the shop is rebuilt |
| D-11 | `/login` only points to WhatsApp, but a working WooCommerce `/my-account/` exists | pages | Account icon → `/my-account/` | Confirm students should use `/my-account/` |
| D-12 | Staging runs a different front-end and its sitemap points to live URLs; staging has no payment methods | staging | Not used for checks | Re-clone staging from live before WP work |
| D-13 | Orphan content: `/course-ibrat/` (page 958) and posts 2402, 2397, 2384 are not linked | WP REST | Untouched | Keep, link or set to draft (no delete) |
| D-14 | Class platform wording differs: FAQ says Google Meet, the open course says Zoom, the diploma says Google Meet or Zoom | pages | Each course shows its own page's wording | Confirm per course |
| D-15 | Course posters exist for only 5 of 16 courses | media | Typographic fallback (Arabic subject word on deep green), no invented imagery | Supply posters for the other 11 |
| D-16 | Some course pages show batch numbers (৪৪তম on the card, ৪৫তম in the detail) and start dates that change often | pages | Batch numbers and dates are **not** shown, since they would go stale in a static preview | Add a "next batch" field to the CMS and keep it current |
| D-17 | Personal course price shown as "$100 (৳১২,৫০০)". The exchange rate is fixed in text | pages, Woo 2585 = 12500 | Shows ৳১২,৫০০ / মাস · মাসিক $১০০ | Confirm the BDT amount is the charged amount |
| D-18 | Reviews have no dates or course names | `/reviews` | Name + "শিক্ষার্থী" (+ city when given) | Optional: add course and year |
| D-21 | One-year courses: fee and schedule | Owner syllabus booklet "আরবী সাহিত্য বিভাগ" (2026-12-17) vs live course pages | Preview now follows the booklet: admission ৳১,০০০ for the first 20 students (then ৳২,০০০), monthly ৳১,০০০, full year upfront ৳৯,০০০. Literature: Sun/Tue/Thu; Diploma: Sat/Mon/Wed; both after Isha, 1.5 h (currently 8:30 pm BD). Live pages said admission ৳২,০০০, Diploma Thu/Sat/Tue 9:00–10:15, Literature 4 days a week | Owner to update the live course pages / WooCommerce product (if any) before the announcement; preview is not a source of truth for prices |
| D-20 | Colour scheme | Owner decision 2026-12-17 | The "গ্রেডিয়েন্ট" palette (first preview's dark navy with blue/violet glow, pastel gradient tiles) is the **default**, and the site opens in **night mode** by default. Day mode (white) stays available through the theme button. This overrides the Master Brief's teal palette and its "no gradients / no glass" rule | Teal and flat Clipio remain in code only for comparison; remove them before go-live if not needed |
| D-19 | Al Qalam font file | Resolved 2026-12-17 | The academy supplied Al Qalam Quran Majeed Web and an updated Hind Siliguri; both are self-hosted | Confirm the Al Qalam licence allows web embedding (the file carries no licence text, only its source http://www.alqlm.org/fonts) |

## Risks (R-)

| ID | Risk | Impact | Mitigation |
|---|---|---|---|
| R-01 | The homepage is a 1.8 MB inline SPA in an Elementor canvas page. Editing it in Elementor could break every SPA route at once | High | Never edit page 2425; build the new home as a separate page and switch with the Reading setting |
| R-02 | Bookshop cart logic (localStorage + Store API sync + nonce) is custom and untested here | High | Keep it as is until a replacement is tested on a staging clone with real gateways disabled |
| R-03 | SPA routes (`/books`, `/payment`, `/faq` …) exist only inside the old homepage. Switching the homepage without real pages for these slugs would 404 them | High | Create real pages for every route before switching (see 06 §5) |
| R-04 | Manual-payment gateways `ccd_*` come from an unknown plugin; its settings and any webhooks can't be seen | Medium | Do not update or reconfigure it during the redesign |
| R-05 | Prices live in three places (Woo, `mk-books.js`, SPA HTML) | Medium | Woo as the single source in the WP build |
| R-06 | PixelYourSite events tie to page and button structure | Medium | Verify events on staging before go-live |
| R-07 | LiteSpeed and Jetpack Boost caches can serve old assets after deploy | Low | Purge after deploy |

## Access I did not have (and did not request)

| Access | Needed for |
|---|---|
| WordPress admin (staging and live) | Plugin list and versions, gateway settings, orders, users, building the CPTs |
| Hosting panel / backups | Verifying backups, staging clone, server redirects |
| Payment-provider merchant panels | Confirming any API or webhook integrations (none seen publicly) |
| Al Qalam web-embedding licence | Confirming the self-hosted Arabic face may be served publicly |

**No backup was taken or verified as part of this work.**
