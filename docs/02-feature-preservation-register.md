# 02 · Feature Preservation Register

Status legend:
- **Preserved (linked):** the redesign links to the existing live feature unchanged.
- **Preserved (re-skinned in preview):** the same behaviour is shown in the new UI and hands off to the same live endpoint.
- **Out of preview scope:** the feature stays as it is on live; the redesign does not touch it.
- **Unverified:** it could not be tested without admin access or a real transaction.

| # | Feature | Route / entry point | Current implementation | Data source | Status in redesign | New UI location | Behaviour that must not change | Regression test |
|---|---|---|---|---|---|---|---|---|
| F-01 | Course enrolment (cart-based) | `/checkout/?add-to-cart=2651, 2580, 2585` | Homepage card links → WooCommerce adds product → checkout | Woo products 2651, 2580, 2585 | Preserved (linked) | Course detail buy box | Same product IDs, same URL and query parameter | Open the link in a fresh session → the cart holds exactly that product at the Store API price. *Not run (it would create a live cart session; see QA report)* |
| F-02 | Course enrolment (WhatsApp) | `wa.me/8801841032597?text=…` | Course pages open WhatsApp with «আসসালামু আলাইকুম, আমি "<course>"-এ ভর্তি হতে চাই।» | Static text | Preserved (re-skinned) with the identical message format | Course detail buy box | Number and message format | Preview: link target and decoded text checked for all 16 courses ✔ |
| F-03 | Bundle purchase | `/checkout/?add-to-cart=2488` | Alapon bundle card | Woo 2488 | Preserved (linked) | Home → Books → bundle card | Product ID | Same as F-01. *Not run* |
| F-04 | Bookshop cart (multi-item) | `/books` (SPA) + `localStorage muskan_bk_cart_v2` + Store API cart sync | Custom JS cart syncs to the Woo Store API with a nonce, then opens `/checkout/` | `mk-books.js` + Woo | Out of preview scope; preview "কিনুন" links to live `/books` | Home → Books ("কিনুন", "সব বই দেখুন") | Cart key, sync logic, nonce handling, product mapping | *Not tested: environment required (would write to the live cart)* |
| F-05 | E-book sample PDFs | `/mk-*-sample*.pdf` | Direct PDF links | Web-root files | Preserved (linked) | Book card "নমুনা পড়ুন" | File paths | HTTP 200 checked for all 4 featured samples ✔ |
| F-06 | Checkout and payment | `/checkout/` | WooCommerce checkout with gateways `ccd_bkash`, `ccd_nagad`, `ccd_rocket`, `ccd_upay`, `ccd_bank` | Woo settings | Out of preview scope (untouched) | Reached only through existing links | Gateways, order creation, emails | *Not tested: a real payment would be needed* |
| F-07 | Payment instructions page | `/payment` | SPA section with wallet and bank details | Hard-coded in SPA | Preserved (linked); numbers intentionally not copied | Footer, FAQ answer | Content and route | Link resolves 200 ✔ |
| F-08 | Cart page | `/cart/` | WooCommerce | Woo | Preserved (linked) | Header cart icon | Route | Link resolves 200 ✔ |
| F-09 | Student account | `/my-account/` | WooCommerce account (login, orders, downloads) | Woo + WP users | Preserved (linked) | Header account icon, drawer, footer | Login, orders, downloads | Route returns 200 ✔; login *not tested (credentials)* |
| F-10 | SPA "login" | `/login` | Message directing to WhatsApp | SPA | Out of scope (unchanged) | — | Route | Route returns 200 ✔ |
| F-11 | Level / placement test | `/level` | Linked on live but **404**; working version on staging `/level/` (28 Q, 5 sections, profile Qs, recommendation) | Staging page JS | Linked to staging; owner decision needed (D-01) | Home → Level section, Courses intro | Question bank and recommendation logic | Staging page 200 ✔; live 404 reported |
| F-12 | Language switch (BN/EN) | Header toggle | Client-side `data-en` swap + `mk-i18n.js` | `mk-i18n.js` | Re-implemented with the same `data-en` pattern for preview chrome; full EN content stays on live | Header "EN", drawer | Must keep working for all content in WP phase | Preview toggle swaps nav and headings and persists ✔ |
| F-13 | Dark mode | Header toggle | Live SPA has a night mode | localStorage | Preserved (re-skinned); key `mk-theme` | Header, drawer | — | Toggle + persistence + system preference ✔ |
| F-14 | Course detail pages | `/course-*.html` ×16 | Static HTML files | Static | Preserved on live; preview uses one shared template `course.html?c=` | Course cards → detail | All 16 URLs stay reachable (no redirect yet) | Template renders all 16 slugs ✔ |
| F-15 | FAQ | `/faq` | SPA accordion | SPA | Preserved (linked) + 8 real Q&A on home | Home → FAQ | — | `<details>` accordion keyboard-operable ✔ |
| F-16 | Reviews | `/reviews` | SPA carousel | SPA | Preserved (linked) + 3 real reviews | Home → Reviews | — | ✔ |
| F-17 | Free resources | `/free` | SPA list of external links | SPA | Preserved (linked) | Home → Free resources | — | ✔ |
| F-18 | WhatsApp community, newsletter | `chat.whatsapp.com/…`, `wa.me?text=আপডেট` | Links | Static | Preserved (linked) | Footer, Free section | Group link | ✔ |
| F-19 | Scholarship, gift, consultation | `/scholarship`, `/personal` | SPA sections → WhatsApp | SPA | Preserved (linked) | Footer, FAQ | — | ✔ |
| F-20 | Policy | `/policy` | SPA section | SPA | Preserved (linked) | Footer | — | ✔ |
| F-21 | Analytics / pixels | site-wide | PixelYourSite (Facebook), Jetpack Stats | Plugins | Out of preview scope; must stay in WP phase | — | Events (AddToCart, Purchase) | *Unverified (admin access required)* |
| F-22 | Caching / performance | site-wide | LiteSpeed Cache, Jetpack Boost | Plugins | Out of scope; purge needed after WP deploy | — | — | *Unverified* |
| F-23 | Orphan legacy content | `/course-ibrat/`, 3 posts | WP page and posts | WP | Untouched | — | Must not be deleted | — |
| F-24 | Staging front-end | `staging.muskanarabic.com` | Separate custom SPA | Staging | Untouched | — | — | — |

**Preview payment logic:** none. The preview never calls the Store API, never writes to a cart and never shows an account number. Every purchase or enrolment button is a plain link to an existing live URL.
