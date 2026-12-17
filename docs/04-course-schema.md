# 04 · Course schema, CourseCard & detail template

Machine-readable version: [`schema/course.schema.json`](../schema/course.schema.json).
Preview data: [`assets/js/data.js`](../assets/js/data.js) (`window.MK_COURSES`).

## Fields

### Required (every course)

| Field | Type | Example | Admin validation |
|---|---|---|---|
| `title` | text | বেসিক আরবি কথোপকথন | required, ≤ 90 chars |
| `slug` | text | basic-conversation | required, unique; never changed after publish |
| `category` | enum `short` · `long` · `personal` · `recorded` | short | required |
| `delivery` | enum `live` · `recorded` · `hybrid` · `personal` | live | required |
| `short` | text (1–2 sentences) | … | required, ≤ 180 chars |
| `price.mode` | enum `fixed` · `monthly` · `admission_monthly` · `free` · `custom` | fixed | required |
| `enrol` | object `{url, kind: cart\|whatsapp\|form, wcId?}` | `{kind:'cart', wcId:2651}` | required; `cart` requires an existing Woo product |
| `status` | enum `published` · `draft` · `closed` | published | required |
| `order` | integer | 1 | required |

### Required depending on `price.mode`

| Mode | Required | Optional | Rendered as |
|---|---|---|---|
| `fixed` | `amount > 0` | `regular` (> amount), `label` | ৳৩,০০০ (~~৳৬,০০০~~) |
| `monthly` | `amount > 0` | `usd` | ৳১২,৫০০ / মাস · মাসিক $১০০ |
| `admission_monthly` | `admission > 0`, `monthly > 0` | — | ৳১,০০০ / মাস · ভর্তি ফি ৳২,০০০ |
| `free` | — | — | ফ্রি |
| `custom` | `label` | — | the label text (e.g. "আলোচনা সাপেক্ষে") |

### Required depending on `delivery` / `category`

| When | Required | Optional |
|---|---|---|
| `live` / `hybrid` / `personal` | `schedule` **or** `duration` | `classes`, `classLength`, `platform`, `batch`, `instructor` |
| `hybrid` | `liveParts`, `recordedParts` | — |
| `recorded` | `lessons` | `videoTime`, `access`, `resources` |
| `long` | `duration` | `curriculum[]` |

### Optional (any course; hidden when empty)

`image {src, w, h}` · `benefits[]` · `outcomes[]` · `curriculum[{h, d}]` · `prerequisites` · `notes[]` · `typeLabel` · `featured` · `fallbackAr` · `liveUrl`

## Pricing rules (enforced in `priceHTML()` in `app.js`)

1. Amount, currency and frequency are separate fields; the UI composes them.
2. **Never show ৳০.** If the required amount is missing or 0, the price block is hidden. The card still shows "বিস্তারিত".
3. A struck-through old price appears only when `regular > amount` **and** the value comes from a real source (Woo regular price or the course page). No invented discounts.
4. Numbers use Bengali digits with South-Asian grouping (৳১২,৫০০).
5. A WooCommerce-linked course must show the Woo **sale** price when one exists. If the page text and Woo disagree, the course goes on the conflict list instead of being guessed (see D-03).

## CourseCard: one component, fixed order

```
┌─────────────────────────────┐
│ image 16:9, object-fit:contain (poster never cropped) │
│ — or typographic fallback (Arabic word + type)        │
├─────────────────────────────┤
│ [type badge]                │
│ Title (H3, links to detail) │
│ Short description           │
│ ▸ classes  ▸ duration  ▸ batch/access  (only non-empty) │
├─────────────────────────────┤
│ Price (+ sub-line)   [বিস্তারিত] │
└─────────────────────────────┘
```

- Height evens out per row: the body flexes and the footer pins to the bottom.
- The whole card has one primary target (title + image → detail). Enrolment happens on the detail page, where the full terms are visible before payment.
- The grid is 3 → 2 → 1 columns at < 1024px and < 640px.

## Course detail template (`course.html?c=<slug>`)

The section order is fixed. A section renders only when its field has data.

1. Breadcrumb: হোম › কোর্স › title
2. Hero: badge, H1, short description, **buy box** (price + enrol CTA + note on where the button goes) | poster or fallback
3. Key-info strip: type, classes, duration, class length, schedule, platform, video time, access, batch, materials
4. কোর্সে যা থাকছে (`benefits`)
5. কোর্স শেষে যা পারবেন (`outcomes`)
6. কোর্সের কাঠামো (`curriculum`)
7. কার জন্য (`prerequisites`)
8. শিক্ষক (`instructor` → teacher record)
9. গুরুত্বপূর্ণ তথ্য (`notes`: refund, certificate, payment terms)
10. প্রশ্ন আছে? → WhatsApp

**URL preservation in WordPress:** the 16 existing `/course-*.html` files keep working until the owner approves 301 redirects to the new `/course/<slug>/` URLs. No redirect is set up without approval.
