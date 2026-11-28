# AGENTS.md — SyamZ Garage® Project Context

This file provides authoritative project context, non-negotiable business data, architectural rules, and verification steps for AI coding agents and contributors working on the **SyamZ Garage®** web application.

---

## 1. Project Overview & Git Branch Architecture

**SyamZ Garage®** is a bilingual (**English `LTR` + Arabic `RTL`**) marketing and service-booking website for a multi-bay automotive repair, wash, painting, detailing, and maintenance facility in **Industrial Area 11, Sharjah, U.A.E.**

The repository intentionally maintains **two distinct visual versions** across Git branches:

| Branch | Version | Aesthetic & Stack |
| :--- | :--- | :--- |
| `main` | **V1 — Executive Light/Dark Editorial** | Clean alternating obsidian (`#0B0C0E`) and alabaster (`#F8F9FA`) surfaces, custom SVG icons, interactive service pre-selection, single-page booking form, embedded Sharjah map. |
| `v2-cinematic-dark` *(active)* | **V2 — Cinematic Motorsport Showroom** | Dark obsidian showroom (`#07080A`), studio automotive photography, **Lenis** inertia scrolling, **Framer Motion** scroll-triggered choreography, **Rolling Workshop Shutter** preloader, 5-step pinned `100vh` storytelling, visual service cards + inspection modal, draggable **Before/After** paint correction slider, and animated 2-step dark glass booking. |

> **Important:** When making edits, confirm which branch you are on (`git branch --show-current`) before modifying components. Do not overwrite `main` unless explicitly requested.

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

## 3. Tech Stack & Toolchain Constraints

- **Framework:** React `^19.3.1` + React DOM `^19.3.1`
- **Build Tool:** Vite `^8.4.0` with `@vitejs/plugin-react` + `babel-plugin-react-compiler` (`@rolldown/plugin-babel`)
- **Language:** TypeScript `~6.0.3` (strict config in `tsconfig.app.json`: `verbatimModuleSyntax: true`, `noUnusedLocals: true`, `noUnusedParameters: true`, `erasableSyntaxOnly: true`)
- **Styling:** Tailwind CSS `^4.3.5` wired through `@tailwindcss/postcss` + `postcss.config.js` (used instead of `@tailwindcss/vite` to remain cleanly compatible with Vite 8)
- **Animation & Scroll (V2):** `framer-motion ^14.14.0` and `lenis ^1.3.29`
- **Linting:** ESLint `^10.15.0` with `eslint-plugin-react-hooks ^7.1.1` (includes React Compiler purity rules) and `typescript-eslint`

### React Compiler & TypeScript Gotchas
- **Pure Render Requirement:** Because `babel-plugin-react-compiler` and `eslint-plugin-react-hooks` v7 are enabled, **never call impure functions (`Date.now()`, `Math.random()`) directly during component render**. Generate booking reference codes (`SYZ-XXXX`) inside submit handlers, and initialize date defaults via lazy `useState(getTodayIsoDate)`.
- **Type-Only Imports:** `verbatimModuleSyntax: true` requires explicit `import type { ... }` for all TypeScript types/interfaces.

---

## 4. Directory & File Architecture (`v2-cinematic-dark`)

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
│   ├── brand/                        # Lossless vector SVGs & high-res transparent PNGs
│   │   ├── logo-horizontal-{dark,light}.{svg,png}
│   │   ├── logo-bilingual-{dark,light}.{svg,png}
│   │   └── logo-mark.svg, logo-mark-light.svg, logo-mark-1024.png
│   └── images/showroom/              # Bespoke studio-lit dark motorsport photography (V2)
│       ├── hero-showroom.jpg
│       ├── story-mechanical.jpg
│       ├── story-painting.jpg
│       ├── story-detailing.jpg
│       ├── story-steam-wash.jpg
│       ├── story-maintenance.jpg
│       ├── compare-before.jpg        # Pixel-aligned swirl/oxidation state for slider
│       └── compare-after.jpg         # Pixel-aligned ceramic mirror-gloss state for slider
└── src/
    ├── index.css                     # Tailwind v4 @theme tokens, font switching, shutter texture, Lenis CSS
    ├── main.tsx                      # React entry point
    ├── App.tsx                       # Root composition, preloader state & shared service selection state
    ├── data/
    │   └── services.ts               # 5 Primary Divisions, 5-Step Story Sequence, 9 Capabilities, Contact/Map constants
    ├── i18n/
    │   ├── types.ts                  # Strict TranslationDictionary & domain ID union types
    │   ├── en.ts                     # Complete English dictionary
    │   ├── ar.ts                     # Complete Arabic dictionary (compile-time parity with en.ts)
    │   └── LanguageContext.tsx       # EN/AR state, localStorage ('syamz-garage-lang'), <html lang/dir> sync
    ├── theme/
    │   └── ThemeContext.tsx          # Light/Dark state, localStorage ('syamz-garage-theme'), <html class="dark"> sync
    └── components/
        ├── SmoothScrollProvider.tsx  # Lenis inertia scroll lifecycle, anchor interception & modal scroll lock
        ├── ScrollProgressBar.tsx     # Fixed 2.5px crimson top scroll progress line (LTR/RTL origin-aware)
        ├── ShutterPreloader.tsx      # Corrugated industrial shutter + speeding car telemetry bar + Skip/Replay
        ├── CinematicHeader.tsx       # Floating glass header, EN|العربية toggle, phone chip, mobile drawer
        ├── ParallaxHero.tsx          # 100svh zoom-out hero, kinetic split headline, floating glass stats pill
        ├── StandardStorySection.tsx  # Sticky 100vh 5-step pinned scroll-storytelling (desktop) + mobile cards
        ├── VisualServicesShowcase.tsx# Full-bleed image service cards, diagonal slashes, inspection modal, 9 stations
        ├── BeforeAfterSlider.tsx     # Draggable pointer/touch/keyboard split-image paint correction slider
        ├── GlassBookingSection.tsx   # Animated 2-step dark glass booking form + WhatsApp/Email dispatch
        ├── CinematicLocationFooter.tsx # 4-pillar strip, Sharjah Google Map + landmark card, legal/TRN footer, Replay Intro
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
- **5-Step Pinned Storytelling Order (`STORY_SEQUENCE`):**
  `mechanical` → `auto-painting` → `detailing` → `car-wash` → `maintenance`
- **9 Specialized Technical Stations (`SecondaryCapabilityId`):**
  `oil-change`, `steam-wash`, `denting`, `ac-service`, `electrical`, `diagnostics`, `tyres`, `brakes`, `alignment`

### Booking Flow Behavior
The site is a static Vite frontend with no backend database. Submitting the booking form validates all required fields, produces a localized confirmation summary with a reference code (`SYZ-XXXX`), and provides one-tap **WhatsApp** (`https://wa.me/971555416655?text=...`) and **Email** (`mailto:tagarageshj@gmail.com?...`) links pre-filled in the active language.

---

## 6. Design System, Bilingual (`EN` / `AR`) & RTL Rules

### Visual Tokens (`src/index.css`)
- **Theme System:** Tailwind CSS v4 class-based dark mode (`@custom-variant dark (&:where(.dark, .dark *));`) managed by `src/theme/ThemeContext.tsx` (`localStorage` key `'syamz-garage-theme'`, pre-hydration inline script in `index.html` to prevent flash).
- **Dark Surfaces:** Obsidian `#07080A`, Shutter `#090A0D`, Charcoal `#111317`, Graphite `#181B22`
- **Light Surfaces (Readability Mode):** Alabaster `#F8F9FA`, Pure White `#FFFFFF`, Brushed Aluminum Shutter `#F1F5F9`, Obsidian Ink `#0B0C0E`, Slate-600/700 body text
- **Accent:** Brand Crimson `#E11D2A` / hover `#DC2626`
- **Typography:**
  - `html[lang="en"]`: **Plus Jakarta Sans**
  - `html[lang="ar"]`: **IBM Plex Sans Arabic** (body) + **Cairo** (headings; `letter-spacing: 0`)

### Non-Negotiable Localization & RTL Rules
1. **Zero Hardcoded UI Copy:** Every user-facing label, placeholder, error, aria-label, and CTA must live in `src/i18n/types.ts` and be implemented in both `src/i18n/en.ts` and `src/i18n/ar.ts`.
2. **Logical Tailwind Utilities:** Prefer `ps-*`, `pe-*`, `ms-*`, `me-*`, `start-*`, `end-*`, `text-start`, and `rtl:bg-gradient-to-l` over physical `left`/`right` properties. Mirror directional icons and diagonal corner accents with `rtl:-scale-x-100`.
3. **Protect Numeric / LTR Data in Arabic Mode:** Always wrap phone numbers (`+971 555 41 66 55`, `055 541 6655`), `TRN: 104839620200003`, emails, booking codes (`SYZ-XXXX`), and `tel`/numeric/date inputs in `dir="ltr"` with `tabular-nums` so RTL never reverses digits.
4. **Zero Horizontal Overflow Invariant:** `document.documentElement.scrollWidth <= document.documentElement.clientWidth` must hold across **375px (mobile)**, **768px (tablet)**, and **1440px (desktop)** in both `LTR` and `RTL`. Use `overflow-x: clip` (not `overflow-x: hidden`, which breaks `position: sticky` in `StandardStorySection`!).
5. **Logo Asset Clarity:** Never embed raster JPEGs for the logo. Use `<BrandLogo />` or the lossless vector/transparent files under `public/brand/`. Keep `BrandLogo` horizontal lockup `dir="ltr"` so the trademark wordmark geometry stays intact while showing the `سيامز مرآب` subtitle in Arabic mode.

---

## 7. Motion, Preloader & Mobile Ergonomics Rules

- **Preloader Safety:** `ShutterPreloader` must remain brisk (~1.1s–1.4s), always expose a visible **Skip / تخطي** button, immediately bypass when `prefers-reduced-motion: reduce` is set, and cleanly release `useSmoothScroll().setLocked(false)` on unmount so scrolling is never trapped.
- **Sticky & Lenis Compatibility:** Always keep `overflow-x: clip` (never `overflow: hidden`) on `html`/`body` and ancestor containers of `StandardStorySection` so the sticky `100vh` pinned split-screen stage functions properly.
- **Touch & Mobile UX:**
  - Maintain `>= 44px` minimum height on interactive buttons, nav links, and form controls.
  - Use `text-base sm:text-sm` (`16px` on mobile) on `<input>`, `<select>`, and `<textarea>` fields to prevent unintended iOS Safari auto-zoom.
  - Keep bottom padding (`pb-24 md:pb-10`) on the footer so `MobileStickyBar` never obscures legal/TRN text on mobile viewports.
  - Keep `touch-none` on `BeforeAfterSlider` so horizontal finger dragging does not fight vertical page scrolling.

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

Before concluding any UI change:
1. Run `npm run build && npm run lint`.
2. Verify both **English (`dir="ltr"`)** and **Arabic (`dir="rtl"`)** via the header toggle.
3. Verify zero horizontal overflow at `375px`, `768px`, and `1440px`.
4. Confirm modals, drawers, and the preloader properly unlock page scroll upon dismissal.
