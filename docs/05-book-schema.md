# 05 · Book schema & BookCard

Machine-readable version: [`schema/book.schema.json`](../schema/book.schema.json).

Books **are WooCommerce products** already. The redesign adds presentation fields only; it never creates a parallel book database.

| Field | Source in WordPress | Required | Notes |
|---|---|---|---|
| `wcId` | Woo product ID | ✔ | Single source for price and checkout |
| `title` | product title | ✔ | |
| `type` | product attribute "ফরম্যাট" (e.g. ই-বুক (PDF)) | ✔ | |
| `price.amount` | Woo active price | ✔ | Never ৳০ |
| `price.regular` | Woo regular price | — | Struck through only if > amount |
| `cover` | product featured image (460×653) | ✔ | `object-fit: contain`, ratio fixed so the grid doesn't jump |
| `pages` | product attribute "পৃষ্ঠা" | — | Hidden when empty (e.g. সহজ আরবি কথোপকথন shows no count; live says "নতুন") |
| `sample` | product meta `_mk_sample_pdf` (media URL) | — | Shows the "নমুনা পড়ুন" button |
| `series` | taxonomy `product_tag` or a new `mk_series` | — | আরবি আলাপন / গল্পে গল্পে আরবি … |
| `featured` | Woo "featured" flag | — | Drives the 4 homepage books |
| `category` | `product_cat` (ই-বুক, বান্ডেল) | ✔ | Existing terms are kept |

**Bundles** are existing Woo products in category `বান্ডেল` (2488, 2489). The card shows three stacked covers, the set range, the regular vs set price, and the existing checkout link.

**BookCard order:** cover → format · pages → title → price (old price) → [নমুনা পড়ুন] [কিনুন].

**Grid:** 4 columns ≥ 1024px, 3 columns 768–1023px, 2 columns below that, and 1 column below 360px.

**Purchase behaviour:** "কিনুন" goes to the existing live `/books` shop, which keeps its own cart and Store-API sync. When the WordPress template is built, the button becomes the standard Woo add-to-cart for `wcId`. That change needs owner sign-off because it replaces the current WhatsApp-first bookshop flow (D-10).
