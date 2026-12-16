# PROJECT-PLAN.md — Chetan Medical Store (Phase 01 Proposal)

**Location:** Ramghat Road, near Pt. Deen Dayal Hospital, Rambag Colony, Aligarh, Uttar Pradesh – 202001  
**Phone:** +91 92594 83905 *(provisional until owner confirmation)*  
**Google Maps:** https://www.google.com/maps/place/?q=place_id:ChIJCcmVL8-kdDkRQ9EQhbJPnIA  
**Scope:** Static, single-page informational & UP FSDA regulatory disclosure website (not an e-commerce or online pharmacy).

---

## 1. Regulatory Compliance Research & Checklist (UP FSDA Directive — Oct 2026)

> **Verification Note:** The official PDF (`https://information.up.gov.in/admin/UploadDocument/OtherPress/compressed_3c9436ef-2fba-4503-9d72-81340ec9eba5.pdf`) could not be fetched directly from this environment (`Unable to connect to the remote server`) and is not indexed verbatim in search results. The checklist below is synthesized from corroborated reporting on UP FSDA Circular **FSDA/OC/2026-27/3208** (issued October 2026, enforcement effective 1 November 2026). **All regulatory fields and hospital-pharmacy classification must be verified by the owner against the physical/official circular and the local Drug Inspector before live compliance claims are made.**

### Compliance Checklist

| # | Requirement | Required Public Details | Verification Status |
|---|---|---|---|
| 1 | **Pharmacy Name & Licensed Premises Address** | Exact registered trade name and full physical premises address matching the Drug Licence. | Provisional (public listing only; needs DL copy match) |
| 2 | **Drug Licence Numbers & Licence Holder** | Active retail drug licence numbers (e.g., Form 20, Form 21; Form 20B/21B if applicable), validity/renewal status, and proprietor/partner/firm name. | Missing (awaiting owner) |
| 3 | **Registered Pharmacist Details** | Full name, UP State Pharmacy Council (UPSPC) registration number, and a clear, recent photograph of the supervising pharmacist. | Missing (awaiting owner) |
| 4 | **Weekly Medicine Stock Disclosure** | Public, searchable medicine stock list updated at least once every 7 days, displaying the **actual last-updated date** (never auto-updated on code deploys). | Missing (awaiting sample export + column confirmation) |
| 5 | **Public Website URL & Counter QR Code** | Live public URL and a printable **QR code** (standee/poster) placed visibly at the billing/dispensing counter for customers and Drug Inspectors. | Planned (generated from confirmed domain) |
| 6 | **Hospital-Based Pharmacy Rules (Conditional)** | Applies if classified as a hospital-attached / in-patient pharmacy: must additionally disclose **Manufacturer, Brand Name, Generic/Salt Name, PTR (Price to Retailer), and PTC (Price to Consumer)**. | Unconfirmed (store is *near* Pt. Deen Dayal Hospital; owner/Drug Inspector must confirm classification) |

### Recommended Stock Schema (Supports Retail + Optional Hospital Mode)
To avoid rework if the Drug Inspector classifies the store under hospital-adjacent rules, the stock JSON/CSV schema supports a simple config flag (`isHospitalPharmacy: false`):
- **Core Retail Columns:** `medicineName`, `genericName` *(recommended)*, `manufacturer` *(recommended)*, `packSize`, `quantity` (or `inStock`), `mrp`
- **Conditional Hospital Columns (rendered when `isHospitalPharmacy: true`):** `ptr` (Price to Retailer), `ptc` (Price to Consumer)
- **Top-level Metadata:** `lastUpdated` (ISO date `YYYY-MM-DD`, manually set only when stock data changes)

---

## 2. Design & SEO Inspiration (4 Reference Benchmarks)

| Reference | Category | What We Adopt | What We Intentionally Exclude |
|---|---|---|---|
| **Grubb's Pharmacy** | Independent community pharmacy | Humanized trust signals (storefront/pharmacist visibility), clear hours & location in the first viewport. | Online prescription refill/transfer forms (out of scope). |
| **Capsule** | Modern digital pharmacy UX | High-whitespace, calm layout, crisp typography, mobile-first scannability without visual clutter. | Delivery pin-code gating, app download banners, shopping flow. |
| **MedPlus / Wellness Forever** | Indian retail pharmacy chains | Strict NAP consistency, local landmark SEO targeting, Google Maps integration, `Pharmacy` Schema.org markup. | Cart, offers/discounts, OTC e-commerce catalog. |
| **Aushadhi Darpan / UP-Pharmacy** | UP FSDA compliance portals | Prominent licence & pharmacist verification card, searchable stock table with visible `Last Updated` badge, printable counter QR standee. | Paid SaaS lock-in, generic multi-tenant templates. |

---

## 3. UI/UX Direction & Single-Page Content Hierarchy

### Visual System
- **Palette:** Restrained medical green (`#0F5132` primary, `#157347` interactive, `#ECF5F0` soft tint) on warm off-white (`#F8FAF9` page background, `#FFFFFF` cards) with high-contrast charcoal text (`#111827`, `#4B5563`). No heavy gradients, decorative blobs, or distracting animations.
- **Typography:** Clean sans-serif (`Inter` / `Plus Jakarta Sans`) paired with `Noto Sans Devanagari` for crisp Hindi rendering. Minimum 16px body size, ≥ 44px touch targets for mobile users.
- **Bilingual Support (English + Hindi):** Static HTML exports in English as the primary SEO language, with a lightweight client-side **EN / हिं** toggle backed by a small `src/data/copy.json` dictionary covering headings, regulatory labels, stock search UI, directions, and FAQs. Key trust/address headers can also display compact bilingual cues.

### 8-Section Single-Page Hierarchy
1. **Navigation & Hero Section:** Store name, verification status/UP FSDA disclosure subtitle, Ramghat Road landmark address, today's open hours, primary CTAs (*Search Stock*, *View Licence & Pharmacist*, *Directions*), click-to-call button, and **EN / हिं** language toggle.
2. **Brief Pharmacy Introduction:** Concise overview of Chetan Medical Store serving patients and families near Pt. Deen Dayal Hospital and Rambag Colony (informational only; no medical advice or unverified claims).
3. **Drug Licence & Regulatory Information:** Clean compliance card showing Licence Holder Name, Drug Licence Numbers (Form 20 / Form 21), validity dates, and exact licensed premises address.
4. **Registered Pharmacist Details:** Dedicated verification card with the pharmacist's real photograph, full name, UPSPC registration number, and duty schedule.
5. **Searchable Medicine Stock Disclosure:**
   - Prominent static banner: `Stock Last Updated: DD MMM YYYY` (with 7-day compliance reminder).
   - Instant client-side search (by brand name, generic salt, or manufacturer) + pagination/windowing for fast mobile performance.
   - Clear disclaimer: *Informational weekly stock disclosure per UP FSDA norms. Please call or visit the counter for live batch availability; online ordering is not offered.*
6. **Contact Details, Operating Hours & Directions:** Exact NAP block, click-to-call (`+91 92594 83905`), opening hours table, landmark directions (opposite/near Pt. Deen Dayal Hospital, Quarsi / Ramghat Road), Google Maps link, and lightweight map embed/card.
7. **Customer FAQs:** 5–6 practical questions (store timings, how to verify the drug licence & pharmacist, stock update frequency, why online ordering/prescription upload is disabled, parking/directions).
8. **Footer & Counter QR Code:** Compact regulatory summary, last-updated reference, and a scannable **QR code** linking to the live site plus a **Print Counter QR Standee** button (`@media print` stylesheet or dedicated `/qr-print` static view) for A4/A5 counter display.

---

## 4. Technical Architecture & Minimal Folder Structure

### Stack
- **Framework:** Next.js App Router with **JavaScript** (`.js` / `.jsx`, no TypeScript)
- **Output:** `output: 'export'` (pure static HTML/CSS/JS)
- **Styling:** Tailwind CSS
- **Hosting:** Vercel (zero backend, zero database, zero API routes, zero auth, zero paid services)

### Minimal Folder Structure
```text
chetan-medical-store/
├── data/
│   └── stock-upload.csv          # Weekly CSV exported from billing software / Excel
├── scripts/
│   └── convert-stock.mjs         # Validates CSV & builds src/data/stock.json with explicit date
├── public/
│   ├── images/
│   │   ├── storefront.webp       # Actual pharmacy photo (owner-provided)
│   │   └── pharmacist.webp       # Registered pharmacist photo (owner-provided)
│   ├── favicon.ico
│   ├── robots.txt
│   └── sitemap.xml
├── src/
│   ├── app/
│   │   ├── layout.js             # Metadata, Open Graph, fonts, Schema.org JSON-LD
│   │   ├── globals.css           # Tailwind base + @media print rules for QR standee
│   │   └── page.js               # Single-page composition
│   ├── components/
│   │   ├── HeaderHero.jsx
│   │   ├── LicencePharmacist.jsx
│   │   ├── StockTable.jsx        # Client component for instant search & filtering
│   │   ├── ContactMap.jsx
│   │   ├── FaqSection.jsx
│   │   └── FooterQr.jsx          # Built-in SVG QR code + printable standee trigger
│   └── data/
│       ├── store.json            # Business, licence, pharmacist, hours, coordinates, domain
│       ├── copy.json             # English & Hindi UI strings + FAQs
│       └── stock.json            # Generated weekly stock JSON + explicit lastUpdated date
├── jsconfig.json
├── next.config.mjs               # { output: 'export', images: { unoptimized: true } }
├── package.json
└── PROJECT-PLAN.md
```

---

## 5. Weekly Stock Update Workflow (Zero-Backend)

1. **Owner Export:** Once a week (or more often), the owner exports stock from their billing software (e.g., Marg ERP, Tally, Vyapar) or updates an Excel sheet and saves it as `data/stock-upload.csv`.
2. **Conversion Script:** Run:
   ```bash
   npm run update-stock -- --date 2026-12-16
   ```
   `scripts/convert-stock.mjs`:
   - Parses `data/stock-upload.csv` using standard Node `fs` (zero heavy dependencies).
   - Validates required headers (`medicine_name`, `quantity`, `mrp`, plus `manufacturer`, `generic_name`, `ptr`, `ptc` if enabled).
   - Normalizes whitespace/numbers and writes `src/data/stock.json` with `"lastUpdated": "2026-12-16"`.
   - **Critical Date Rule:** The script **requires** an explicit `--date YYYY-MM-DD` argument (or falls back to a date cell/abort), so routine website builds or Vercel redeployments **never** alter `lastUpdated`.
3. **Deploy:** Commit `data/stock-upload.csv` and `src/data/stock.json`, push to GitHub, and Vercel automatically publishes the updated static site.

---

## 6. Local SEO Plan (Aligarh & Ramghat Road)

- **Target Keywords (natural placement only):**
  - `Chetan Medical Store Aligarh`
  - `Medical store in Aligarh`
  - `Pharmacy in Aligarh`
  - `Medical store on Ramghat Road`
  - `Medical store near Deen Dayal Hospital Aligarh`
  - `Chemist near Pt. Deen Dayal Upadhyay Hospital Quarsi`
- **Technical SEO Deliverables:**
  - Semantic HTML5 (`header`, `main`, `section`, `article`, `footer`) and strict single `<h1>` hierarchy.
  - `Pharmacy` + `LocalBusiness` + `FAQPage` JSON-LD structured data with verified geo-coordinates and `hasMap` Google Maps URL.
  - Canonical `<link rel="canonical">` wired once the production domain is confirmed (placeholder/omitted or env-free config key until confirmed).
  - Open Graph metadata, `favicon.ico`, `robots.txt`, and `sitemap.xml`.
  - Optimized local WebP images (`width`/`height` set to prevent CLS) and minimal client JS bundle for strong Core Web Vitals.

---

## 7. Missing Information Required from the Pharmacy Owner

Before implementation can be finalized for production compliance, please confirm and provide:

1. **Legal & Drug Licence Details:**
   - Exact licensed store name (confirm "Chetan Medical Store") and exact premises address as printed on the Drug Licence.
   - Licence holder's full name (proprietor / partners / firm).
   - All active Drug Licence numbers (Form 20, Form 21, and any others) + issue/valid-until dates.
   - **Hospital Classification:** Confirm with the local Drug Inspector whether the store is treated solely as a retail pharmacy or as a hospital-based pharmacy (requiring PTR & PTC pricing columns).
2. **Registered Pharmacist Details:**
   - Full name of the registered pharmacist.
   - Uttar Pradesh State Pharmacy Council (UPSPC) registration number.
   - Clear, recent portrait photograph of the pharmacist.
3. **Store Operations & Media:**
   - Exact opening & closing hours (including Sundays/holidays).
   - Confirmed phone/WhatsApp inquiry number (confirm `+91 92594 83905`).
   - Exact latitude/longitude or Google Maps pin confirmation.
   - 1–2 real photographs of the pharmacy storefront / dispensing counter.
4. **Stock & Domain:**
   - Sample CSV/Excel stock export from the store's billing software (and confirmation of which columns to publish publicly).
   - Actual date of the initial stock count.
   - Confirmed production domain name (e.g., `chetanmedicalstore.in`) for the counter QR code, `sitemap.xml`, and canonical URL.
