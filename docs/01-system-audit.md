# 01 · System audit (read-only)

**Audit date:** 2026-12-17
**Method:** public HTTP only. That covers sitemaps, rendered pages, the WordPress REST index, the WooCommerce Store API (`/wp-json/wc/store/v1/products`, `/cart`) and static JS/CSS files.
**Not used:** WordPress admin, hosting panel, database, FTP/SSH, payment-gateway dashboards. No credentials were requested or used.
**Changes made to live or staging:** none. No login, no form submission, no order, no add-to-cart on the live store.

---

## 1. Platform

| Item | Finding | How verified |
|---|---|---|
| CMS | WordPress | `/wp-json/` index |
| Commerce | WooCommerce. Store API `wc/store/v1` is enabled; the `wc/v1-v3` admin APIs exist but need auth | REST namespaces |
| Theme | Hello Elementor (`elementor-hello-elementor/v1` namespace) | REST namespaces |
| Page builder | Elementor. The homepage (page id 2425) uses the `elementor_canvas` template | `wp/v2/pages` |
| Other plugins (from REST namespaces) | Jetpack (incl. Boost, Blaze, Stats, forms), LiteSpeed Cache, PixelYourSite (Facebook + OpenAI add-ons), `ventraconnect_sl/v1`, WooCommerce Admin/Analytics/POS, `mcp`, `wp-abilities` | REST index |
| Hosting / CDN | Hostinger (`server: hcdn`) | response headers |
| Staging | `staging.muskanarabic.com` exists, with a different custom front-end (`app-v64.css`, `/mk-nav-v80.js`), no payment methods enabled, and a working `/level/` placement test | public pages + Store API |

## 2. How the live front-end is built

The live site is **not** a normal WordPress theme front-end. It is a hybrid:

1. **Homepage** (`/`, WP page 2425). One Elementor-canvas page embedding a large custom single-page app (~1.8 MB HTML, CSS and JS inline). Client-side routes `/courses`, `/books`, `/free`, `/faq`, `/teacher`, `/reviews`, `/about`, `/contact`, `/newsletter`, `/gallery`, `/scholarship`, `/payment`, `/personal`, `/policy`, `/why`, `/features` and `/login` all return the same 1,808,969-byte document and show a section by JS.
2. **Course detail pages**. 16 static files at the web root, `course-*.html`, outside WordPress.
3. **Bookshop data**. `/mk-books.js` holds `window.MK_BOOKS` (28 e-books) and `window.MK_BUNDLES` (2 bundles), with hard-coded prices, sample-PDF paths and WhatsApp purchase links.
4. **Translations**. `/mk-i18n.js` (573 KB) plus `data-en` attributes; the language switch is client-side only.
5. **Commerce pages**. Standard WooCommerce `/cart/`, `/checkout/` (redirects to `/cart/` when empty) and `/my-account/`.

## 3. URL / route map

| Route | Type | Status (2026-12-17) | Purpose | Preview mapping |
|---|---|---|---|---|
| `/` | WP page 2425 (Elementor canvas, custom SPA) | 200 | Home | `index.html` |
| `/courses` | SPA route | 200 | Course listing | `courses.html` |
| `/books` | SPA route | 200 | Bookshop | Home → Books section; "সব বই দেখুন" links to live `/books` |
| `/free` | SPA route | 200 | Free resources | Home → Free section; links to live `/free` |
| `/faq` | SPA route | 200 | Full FAQ | Home → FAQ (8 items); links to live `/faq` |
| `/teacher` | SPA route | 200 | Teachers | Home → Academy section; links to live |
| `/reviews` | SPA route | 200 | Student reviews | Home → Reviews (3); links to live |
| `/about`, `/why`, `/features` | SPA routes | 200 | About / why Arabic / features | Footer links to live |
| `/contact` | SPA route (WP page 200 also exists) | 200 | Contact | Footer `#contact`; links to live |
| `/newsletter` | SPA route | 200 | Updates via WhatsApp | Footer link to live |
| `/gallery` | SPA route | 200 | Gallery | Footer link to live |
| `/scholarship` | SPA route | 200 | Scholarship and gift requests | Footer + FAQ link to live |
| `/payment` | SPA route | 200 | Payment instructions | Footer + FAQ link to live (numbers **not** copied) |
| `/personal` | SPA route | 200 | Personal consultation | Footer link to live |
| `/policy` | SPA route | 200 | Refund, privacy and copyright policy | Footer link to live |
| `/discount` | listed in sitemap | **404** | Discount area | Not linked; see D-02 |
| `/level` | linked from live SPA ("লেভেল নির্ধারণ") | **404 on live**, 200 on staging | Placement test | Linked to staging `/level/`; see D-01 |
| `/login` | SPA route | 200 | Points to WhatsApp only | Header account icon → `/my-account/` |
| `/cart/` | WooCommerce (page 1116) | 200 | Cart | Header cart icon |
| `/checkout/` | WooCommerce (page 1117) | 302 → `/cart/` when empty | Checkout | Enrol buttons with `?add-to-cart=ID` |
| `/my-account/` | WooCommerce (page 2661) | 200 | Student account | Header account icon + footer |
| `/course-*.html` ×16 | static files | 200 | Course details | `course.html?c=<slug>` (one shared template) |
| `/course-ibrat/` | WP page 958 (Elementor) | not linked from nav | Old course page | Not touched |
| `/arabic-reading-course/`, `/easy-arabic-speaking/`, post 2397 | WP posts | not linked | Old posts | Not touched |
| `/mk-*.webp`, `/mk-*.pdf`, `/ukto-course-poster.jpg`, `/director-photo.webp` | media at web root | 200 | Posters, covers, samples | Hot-linked read-only by the preview |

**Rule for the redesign:** every route above keeps its exact path. The preview links to live URLs and never re-implements them.

## 4. Commerce & payment inventory (no secrets)

| Item | Finding | Source |
|---|---|---|
| Currency | BDT, minor unit 2 | Store API |
| Enabled payment methods (live) | `ccd_bkash`, `ccd_nagad`, `ccd_rocket`, `ccd_upay`, `ccd_bank` (custom manual-payment gateways) | `GET /wp-json/wc/store/v1/cart` → `payment_methods` |
| Enabled payment methods (staging) | none | same endpoint on staging |
| Payment flow (public instructions) | Customer sends money manually to a personal mobile-wallet number or bank account, then sends order number and transaction ID on WhatsApp; access is granted after manual confirmation | `/payment`, FAQ |
| Gateway plugin / webhooks / merchant API | **Not verifiable** without admin access. The `ccd_` prefix suggests a custom or third-party manual gateway plugin | — |
| Coupons | Cart reports none applied; coupon configuration not visible publicly | Store API |
| Shipping | `needs_shipping: false` (digital goods only) | Store API |
| Products | 41 WooCommerce products: 9 course products, 21 e-books, 2 bundles, 2 legacy uncategorised duplicates, and others (full list in [§5](#5-woocommerce-product-inventory)) | Store API |
| Add-to-cart entry points on homepage | 2651 (open live course), 2580 (spoken & reading), 2585 (personal 1:1), 2488 (Alapon bundle) | homepage HTML |
| Bookshop cart | Bookshop keeps its own cart in `localStorage` (`muskan_bk_cart_v2`). On "অর্ডার ফর্মে যান" it syncs items into the WooCommerce Store API cart (`/wp-json/wc/store/v1/cart`, with the `Nonce` header) and then opens `/checkout/` | homepage JS |
| Student accounts | WooCommerce `/my-account/` exists; the SPA `/login` route only directs users to WhatsApp | public pages |
| Account numbers, merchant IDs, API keys | **Deliberately not copied** into this report or the preview code | — |

## 5. WooCommerce product inventory

Prices are as reported by the public Store API on 2026-12-17.

| ID | Product | Regular | Sale | Category | Used on site as |
|---|---|---|---|---|---|
| 2651 | উন্মুক্ত লাইভ আরবি কথোপকথন | 3000 | 1500 | – | Course card add-to-cart |
| 2614 | ঐচ্ছিক ফির কোর্স | 500 | – | – | Not seen on site (D-06) |
| 2585 | পার্সোনাল ওয়ান-টু-ওয়ান | 12500 | – | – | Course card add-to-cart |
| 2584 | ডিপ্লোমা | 2000 | – | – | Not linked; admission fee only (D-04) |
| 2583 | বেসিক কথোপকথন (২ মাস) | 3000 | – | – | Not linked (card uses WhatsApp) |
| 2582 | সাহিত্য | 2000 | – | – | Not linked; admission fee only (D-04) |
| 2581 | প্রাকটিক্যাল কথোপকথন (১ মাস) | 3000 | – | – | Unclear mapping (D-05) |
| 2580 | স্পোকেন এন্ড রিডিং (২ মাস) | 3000 | – | – | Course card add-to-cart |
| 2579 | রিডিং ক্লাব | 499 | – | – | Not linked (card uses WhatsApp) |
| 2488 | আলাপন বান্ডেল (MK-BUNDLE-01) | 2500 | 1790 | বান্ডেল | Bundle add-to-cart |
| 2489 | গল্পে গল্পে বান্ডেল (MK-BUNDLE-02) | 1500 | 750 | বান্ডেল | Bundle (bookshop cart) |
| 2435–2453 | আরবি আলাপন ১–১০ | 250 each | – | ই-বুক | Bookshop |
| 2469–2487 | গল্পে গল্পে আরবি ১–১০ | 150 each | 99 each | ই-বুক | Bookshop |
| 2467 | সহজ আরবি কথোপকথন | 200 | – | ই-বুক | Bookshop |
| 2465 | মিডিয়া আরবি চর্চা ১ | 100 | 20 | ই-বুক | Bookshop |
| 2463 | ডায়েরির পাতা থেকে ১ | 200 | – | ই-বুক | Bookshop |
| 2461, 2459 | আল কিসাসুল আরাবিয়্যাহ ২, ১ | 100 each | – | ই-বুক | Bookshop |
| 2457 | হিকায়াতুম মিনাল হায়াত | 100 | – | ই-বুক | Bookshop |
| 2455 | আরবি শত গল্প | 100 | – | ই-বুক | Bookshop |
| 2593 | আরবি শত অনুচ্ছেদ (প্রথম খণ্ড) | 224 | 100 | ই-বুক | Bookshop |
| 1179, 1168 | কিসাস / হিকায়াত (legacy) | 200 | 100 | Uncategorized | Legacy duplicates (D-07) |

## 6. Content inventory (what the preview uses, and from where)

| Content | Count | Source on live | Used in preview |
|---|---|---|---|
| Course records | 16 (5 short live, 3 long-term, 8 recorded) | homepage cards + `course-*.html` | All 16, in `assets/js/data.js` |
| Course posters | 5 real posters | `/mk-*-poster.webp`, `/ukto-course-poster.jpg`, covers | Hot-linked; the other 11 courses have no poster, so a typographic fallback is used and nothing is invented |
| Teachers | 2 (director + Ustad Enamul Hasan) with photos | `/teacher` | Home academy section; course detail where named |
| E-books | 28 + 2 bundles | `/mk-books.js` + Store API | 4 featured + both bundles on home; rest via live `/books` |
| Book covers and sample PDFs | 28 each | `/mk-*.webp`, `/mk-*-sample*.pdf` | Hot-linked |
| FAQ | ~35 Q&A across course panels and `/faq` | SPA | 8 general Q&A on home, rest via live `/faq` |
| Reviews | 6 | `/reviews` | 3 on home (text only, no photos) |
| Features / why-Arabic / about | 6 features, about text | SPA | Paraphrased into trust strip and academy section |
| Free resources | ~20 external links in 6 groups | `/free` | 3 group cards on home linking to live `/free` |
| Level test | 28 questions, 5 sections + profile questions, instant result | staging `/level/` | Home level section, linked to staging (D-01) |
| Contact | WhatsApp/phone +880 1841-032597, `muskanarabicacademy@gmail.com`, WhatsApp community | `/contact`, footer | Footer, CTA |
| Hero visual | Poster of the open live conversation course (real, from live) | `/ukto-course-poster.jpg` | Hero featured course |

Nothing in the preview is placeholder copy. If the live source has no value for a field, the field is omitted.
