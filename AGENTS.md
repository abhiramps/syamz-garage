# AGENTS.md — SyamZ Garage® Project Context (`main`)

This file provides authoritative project context, non-negotiable business data, architectural rules, and verification steps for AI coding agents and contributors working on the **SyamZ Garage®** web application on the **`main`** branch.

---

## 1. Project Overview & Git Branch Architecture

**SyamZ Garage®** is a bilingual (**English `LTR` + Arabic `RTL`**) marketing and service-booking website for a multi-bay automotive repair, wash, painting, detailing, and maintenance facility in **Industrial Area 11, Sharjah, U.A.E.**

The repository intentionally maintains **two distinct visual versions** across Git branches:

| Branch | Version | Aesthetic & Stack |
| :--- | :--- | :--- |
| `main` *(active)* | **V1 — Executive Light/Dark Editorial** | Alternating obsidian (`#0B0C0E`) and alabaster/white (`#F8F9FA` / `#FFFFFF`) surfaces, bespoke 2-tone SVG brand iconography, interactive category filtering & service pre-selection, single-page booking/estimate form with instant confirmation, embedded Sharjah map, and pure CSS transitions (no heavy animation/scroll dependencies). |
| `v2-cinematic-dark` | **V2 — Cinematic Motorsport Showroom** | Full-dark obsidian showroom (`#07080A`), studio automotive photography (`public/images/showroom/`), **Lenis** inertia scrolling, **Framer Motion** choreography, Rolling Workshop Shutter preloader, 5-step pinned `100vh` storytelling, Before/After slider, and 2-step dark glass booking. |

> **Important:** Confirm the current branch (`git branch --show-current`) before making edits. Keep `main` lightweight and aligned with the V1 Executive Light/Dark Editorial design unless explicitly asked to merge or change visual direction.

---

## 2. Exact Brand, Legal & Contact Data (Source of Truth)

**Never invent, abbreviate, or alter these exact credentials.** All UI surfaces, metadata, legal footers, and booking summaries must match these strings verbatim:

- **Brand Name:** `SyamZ Garage®` (Arabic: `سيامز مرآب`)
- **Legal Entity (EN):** `Tareeq Al Fakhr Auto Maintenance L.L.C.`
- **Legal Entity (AR):** `طريق الفخر لصيانة السيارات ذ.م.م`
- **Tagline:** `Complete Auto Care` (Arabic: `عناية متكاملة بالسيارات`)
- **Location:** `Industrial Area 11, Sharjah, U.A.E.`
- **Key Landmark:** `Opp. Industrial Area Police Station` (Arabic: `مقابل مركز شرطة المنطقة الصناعية`)
- **Postal Address:** `P.O. Box: 20151, Sharjah - U.A.E.` (Arabic: `ص.ب: 20151، الشارقة - إ.ع.م`)
- **Phone / WhatsApp:**
  - International display: `+971 555 41 66 55`
  - Local UAE display: `055 541 6655`
  - `tel:` link: `tel:+971555416655`
  - WhatsApp link: `https://wa.me/971555416655`
- **Official Email:** `tagarageshj@gmail.com` (`mailto:tagarageshj@gmail.com`)
- **UAE Tax Registration Number (TRN):** `104839620200003`
- **Operating Schedule Guidance:** `Saturday – Thursday` — *"Call or WhatsApp to confirm immediate bay availability"* (*"السبت – الخميس | اتصل أو تواصل عبر واتساب لتأكيد توفر المسار الفوري"*). **Do not fabricate exact daily opening/closing clock hours** unless explicitly provided by the business owner.

---

## 3. Tech Stack & Toolchain Constraints (`main`)

- **Framework:** React `^19.3.1` + React DOM `^19.3.1`
- **Build Tool:** Vite `^8.4.0` with `@vitejs/plugin-react` + `babel-plugin-react-compiler` (`@rolldown/plugin-babel`)
- **Language:** TypeScript `~6.0.3` (strict config in `tsconfig.app.json`: `verbatimModuleSyntax: true`, `noUnusedLocals: true`, `noUnusedParameters: true`, `erasableSyntaxOnly: true`)
- **Styling:** Tailwind CSS `^4.3.5` wired through `@tailwindcss/postcss` + `postcss.config.js` (chosen for clean compatibility with Vite 8)
- **Motion & Scrolling:** Lightweight native CSS smooth scrolling (`scroll-behavior: smooth` + `scroll-padding-top: 5.5rem`) and GPU-friendly CSS transitions (`prefers-reduced-motion` compliant). Zero third-party animation/scroll packages on `main`.
- **Linting:** ESLint `^10.15.0` with `eslint-plugin-react-hooks ^7.1.1` (includes React Compiler purity rules) and `typescript-eslint`

### React Compiler & TypeScript Gotchas
- **Pure Render Requirement:** Because `babel-plugin-react-compiler` and `eslint-plugin-react-hooks` v7 are enabled, **never call impure functions (`Date.now()`, `Math.random()`) directly during component render**. Generate booking reference codes (`SYZ-XXXX`) inside submit handlers, and initialize date defaults via lazy `useState(getTodayIsoDate)`.
- **Type-Only Imports:** `verbatimModuleSyntax: true` requires explicit `import type { ... }` for all TypeScript types/interfaces.

---

## 4. Directory & File Architecture (`main`)

```text
├── AGENTS.md                         # AI project context (this file)
├── index.html                        # Google Fonts, SEO/OpenGraph, full favicon & PWA manifest links
├── postcss.config.js                 # @tailwindcss/postcss configuration for Tailwind v4
├── public/
│   ├── favicon.svg / favicon.ico     # Enhanced vector + multi-size ICO favicons
│   ├── favicon-16x16.png / 32x32.png # Standard PNG favicons
│   ├── apple-touch-icon.png          # 180x180 iOS home screen icon
│   ├── android-chrome-192x192.png    # PWA icon (192px)
│   ├── android-chrome-512x512.png    # PWA icon (512px)
│   ├── og-image.png                  # 1200x630 branded social preview card
│   ├── site.webmanifest              # Web app manifest
│   └── brand/                        # Lossless vector SVGs & high-res transparent PNGs
│       ├── logo-horizontal-{dark,light}.{svg,png}
│       ├── logo-bilingual-{dark,light}.{svg,png}
│       └── logo-mark.svg, logo-mark-light.svg, logo-mark-1024.png
└── src/
    ├── index.css                     # Tailwind v4 @theme tokens, EN/AR font switching, motorsport grid & utilities
    ├── main.tsx                      # React entry point
    ├── App.tsx                       # Root composition & shared service pre-selection state
    ├── data/
    │   └── services.ts               # 5 Primary Services, 9 Specialized Capabilities, Contact & Sharjah Map constants
    ├── i18n/
    │   ├── types.ts                  # Strict TranslationDictionary & domain ID union types
    │   ├── en.ts                     # Complete English dictionary
    │   ├── ar.ts                     # Complete Arabic dictionary (compile-time parity with en.ts)
    │   └── LanguageContext.tsx       # EN/AR state, localStorage ('syamz-garage-lang'), <html lang/dir> sync
    └── components/
        ├── Header.tsx                # Sticky obsidian glass header, EN|العربية toggle, phone chip, Book CTA, mobile drawer
        ├── Hero.tsx                  # Obsidian hero, diagonal ribbons, bilingual emblem showcase card, 5-division quick select
        ├── ServicesSection.tsx       # Alabaster section, scroll-snap category tabs, 5 pillar cards, 9 specialized stations
        ├── WhyChooseSection.tsx      # Obsidian 4-pillar executive strip + direct reception Call/WhatsApp banner
        ├── BookingSection.tsx        # Single-page 4-part booking/estimate form + instant confirmation & WhatsApp/Email dispatch
        ├── LocationSection.tsx       # Address/landmark/schedule/contact card + embedded Sharjah Google Map & vector underlayer
        ├── Footer.tsx                # Letterhead-inspired obsidian footer with dual EN/AR legal entity & TRN badge
        ├── MobileStickyBar.tsx       # Fixed md:hidden bottom thumb dock (Call | WhatsApp | Book) with safe-area padding
        ├── BrandLogo.tsx             # Live typography + extracted SVG emblem lockup (horizontal | bilingual | mark)
        └── ServiceIcons.tsx          # Bespoke 2-tone automotive workshop icons & UI icons
```

---

## 5. Workshop Services Taxonomy

All service IDs are strongly typed in `src/i18n/types.ts` and configured in `src/data/services.ts`:

- **5 Primary Workshop Divisions (`PrimaryServiceId`):**
  1. `mechanical` — Mechanical Repair (engine, suspension, brakes, electrical & OBD computer diagnostics)
  2. `car-wash` — Car Wash & Steam Wash (snow-foam wash, interior detailing, thermal steam sanitization)
  3. `auto-painting` — Auto Painting & Denting (panel beating, computerized OEM color matching, oven refinishing)
  4. `detailing` — Detailing & Polish (multi-stage paint correction, swirl removal, UV/ceramic gloss protection)
  5. `maintenance` — Maintenance & Oil Change (synthetic oil & filters, AC service, tyres, 3D wheel alignment & balancing)
- **9 Specialized Technical Stations (`SecondaryCapabilityId`):**
  `oil-change`, `steam-wash`, `denting`, `ac-service`, `electrical`, `diagnostics`, `tyres`, `brakes`, `alignment`

### Interactive Service-to-Booking Sync
- Clicking any division in `Hero.tsx`, clicking `"Select for Estimate"` on a primary card in `ServicesSection.tsx`, or toggling any of the 9 specialized capability cards updates shared `selectedServices` state in `App.tsx`, keeping `BookingSection.tsx` pre-populated in real time.
- The site is a static Vite frontend with no backend database. Submitting the booking form validates all fields, displays a localized confirmation card with a reference code (`SYZ-XXXX`), and provides one-tap **WhatsApp** (`https://wa.me/971555416655?text=...`) and **Email** (`mailto:tagarageshj@gmail.com?...`) links pre-filled in the active language.

---

## 6. Design System, Bilingual (`EN` / `AR`) & RTL Rules

### Visual Tokens (`src/index.css`)
- **Dark Surfaces:** Obsidian `#0B0C0E`, Charcoal `#111317`, Graphite `#181B22`
- **Light Surfaces:** Pure White `#FFFFFF`, Alabaster `#F8F9FA`
- **Accent:** Brand Crimson `#E11D2A` / hover `#DC2626`
- **Typography:**
  - `html[lang="en"]`: **Plus Jakarta Sans**
  - `html[lang="ar"]`: **IBM Plex Sans Arabic** (body) + **Cairo** (headings; `letter-spacing: 0`)

### Non-Negotiable Localization & RTL Rules
1. **Zero Hardcoded UI Copy:** Every user-facing label, placeholder, error, aria-label, and CTA must live in `src/i18n/types.ts` and be implemented in both `src/i18n/en.ts` and `src/i18n/ar.ts`.
2. **Logical Tailwind Utilities:** Prefer `ps-*`, `pe-*`, `ms-*`, `me-*`, `start-*`, `end-*`, `text-start`, and `rtl:bg-gradient-to-l` over physical `left`/`right` properties. Mirror directional icons and diagonal corner accents with `rtl:-scale-x-100`.
3. **Protect Numeric / LTR Data in Arabic Mode:** Always wrap phone numbers (`+971 555 41 66 55`, `055 541 6655`), `TRN: 104839620200003`, emails, booking codes (`SYZ-XXXX`), and `tel`/numeric/date inputs in `dir="ltr"` with `tabular-nums` so RTL never reverses digits.
4. **Zero Horizontal Overflow Invariant:** `document.documentElement.scrollWidth <= document.documentElement.clientWidth` must hold across **375px (mobile)**, **768px (tablet)**, and **1440px (desktop)** in both `LTR` and `RTL`. Keep `overflow-x: clip` on `html` and `body`.
5. **Logo & Imagery Policy:** Do not invent unverified client photos on `main`. Use `<BrandLogo />`, the lossless assets in `public/brand/`, and bespoke SVGs in `ServiceIcons.tsx`. Keep `BrandLogo` horizontal lockup `dir="ltr"` so the trademark geometry stays intact while showing the `سيامز مرآب` subtitle in Arabic mode.

---

## 7. Mobile & Web Ergonomics Rules

- **Touch Targets:** Maintain `>= 44px` minimum height on interactive buttons, nav links, filter pills, and form controls.
- **iOS Auto-Zoom Prevention:** Use `text-base sm:text-sm` (`16px` on mobile) on `<input>`, `<select>`, and `<textarea>` fields.
- **Sticky Mobile Bar Clearance:** Keep bottom padding (`pb-24 md:pb-10`) on `Footer.tsx` so `MobileStickyBar` never obscures legal/TRN text on mobile viewports.
- **Mobile Drawer Scroll Lock:** `Header.tsx` locks `document.body.style.overflow = 'hidden'` when the mobile drawer is open and must always restore `''` on close, Escape key, or unmount.
- **Instant Map Fallback:** `LocationSection.tsx` layers an instant inline SVG Sharjah Industrial Area 11 landmark map directly behind the embedded Google Maps `<iframe>` so the map frame renders meaningfully even while tiles stream in.

---

## 8. Commands & Verification Checklist

```bash
# Start local Vite dev server
npm run dev

# Strict TypeScript check + production bundle (MUST pass with 0 errors)
npm run build

# ESLint + React Compiler & Hooks check (MUST pass with 0 warnings/errors)
npm run lint

# Preview production build locally
npm run preview
```

Before concluding any UI change on `main`:
1. Run `npm run build && npm run lint`.
2. Verify both **English (`dir="ltr"`)** and **Arabic (`dir="rtl"`)** via the header switcher.
3. Verify zero horizontal overflow at `375px`, `768px`, and `1440px`.
4. Confirm the mobile navigation drawer unlocks body scroll upon dismissal.
