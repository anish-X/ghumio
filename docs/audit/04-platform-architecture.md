# Audit 5 — Architecture for Web + Android + iOS

> **Context**: Ghumio is currently a **React 19 + TypeScript 5.7 + Vite 6 + Tailwind 3** web-only SPA (`package.json`) using `useState<AppView>` for navigation (`src/App.tsx:37`). The goal is a production-grade marketplace on **Web, Android, and iOS**.

---

## 1. Options Evaluation

| Criterion | A) Expo / React Native + Shared TS Domain (Monorepo) | B) Existing Web App + Capacitor | C) Flutter | D) PWA First (Enhanced Web) |
| :--- | :--- | :--- | :--- | :--- |
| **Build Effort** | **Medium-High**: Keep/upgrade web app; build native UI screens in RN/Expo using shared types, API client, pricing/validation logic. | **Low**: Wraps existing Vite React app in WebView with native plugins (status bar, share, filesystem). | **High**: Complete rewrite in Dart; zero code reuse from existing 7,595 lines of TS/React. | **Lowest**: Add Service Worker, manifest, router, and responsive fixes to current React app. |
| **Performance (Mid-Range Android in Nepal)** | **High**: Native views, 60fps FlatList scrolling, native navigation transitions, low memory overhead vs WebView. | **Low-Medium**: WebView + 494KB JS bundle + DOM layout overhead lags on budget Android phones (4GB RAM). | **High**: Compiled Skia/Impeller native rendering, 60fps. | **Medium**: Bound by mobile browser engine; good if bundle is split, but no Play Store/App Store presence. |
| **Native Feel & Platform APIs** | **High**: True iOS HIG & Material 3 navigation, native sheets, haptics, reliable eSewa/Khalti/Fonepay app deep-linking, offline SQLite/AsyncStorage vouchers. | **Low-Medium**: Still feels like a website inside a WebView (scroll physics, keyboard resize, back-gesture quirks) unless heavily tuned. | **High**: Excellent native feel, though iOS Cupertino widgets require extra care. | **Low on iOS**: iOS Safari limits push notifications, background sync, and payment app handoff; no app store discovery. |
| **Team Skill Fit (React / TS)** | **100% Fit**: Same TypeScript, React mental model, hooks, Zod/TanStack Query, and shared `@ghumio/core` package. | **100% Fit**: Pure web React/TS. | **Poor Fit**: Requires Dart + Flutter expertise; splits web and mobile teams. | **100% Fit**: Pure web React/TS. |
| **Long-Term Maintenance** | **Strong**: Single monorepo (`apps/web`, `apps/mobile`, `packages/core`, `packages/tokens`). Supplier/Admin stay web-only; Customer app runs on Web + iOS + Android. | **Fragile**: WebView plugin breakage on OS updates, dual UX compromises between desktop web and mobile app. | **High Cost**: Maintaining React web + Flutter mobile doubles feature/bugfix effort. | **Low Cost, Limited Ceiling**: Fine for web, blocks native store distribution and deep wallet integrations. |

---

## 2. Recommendation: **Option A — Monorepo with React Web + Expo (React Native) + Shared TypeScript Domain & Tokens**

**Why Option A wins for Ghumio**:
1. **Matches team skills**: Zero language switch (TypeScript + React across Web and Mobile).
2. **Right-sizes each surface**:
   - **Customer Marketplace**: Needs Web (SEO for international trekkers searching Google) **and** native Android/iOS (domestic Nepali travelers booking buses, using eSewa/Khalti deep-links, and pulling up offline QR tickets on highways).
   - **Supplier Portal & Admin Console**: Stay **Web-only** (responsive), avoiding unnecessary native mobile maintenance for back-office tables and moderation queues.
3. **Pragmatic Bridge**: While native screens are built in Phase 4, **Phase 1–3 fixes the Web app first** (URL routing, design tokens, shared domain logic, PWA offline voucher caching) so web & mobile web work immediately.

*(Note: Option D — PWA improvements — should be shipped inside Phase 1–2 as a stepping stone, not as the final mobile strategy.)*

---

## 3. Target Architecture & Code Reusability

### Monorepo Structure
```text
ghumio/
├── apps/
│   ├── web/                 # Vite + React (or Next.js App Router for SEO on tour pages)
│   └── mobile/              # Expo (SDK 52+) + Expo Router (iOS & Android)
├── packages/
│   ├── core/                # Shared TS types, pricing/FX math, Zod schemas, API client, date/filter logic
│   └── tokens/              # Platform-agnostic design tokens -> CSS vars + RN theme object
```

### Reusable vs. Rewrite Assessment (from current `src/`)
| Current Code | Reusable? | Action Required |
| :--- | :--- | :--- |
| `src/types/index.ts` (230 lines) | **Yes (90%)** | Move to `packages/core/types/`; remove `any` in `AppView`/`CheckoutPageProps` (`src/types/index.ts:224`), add `User`, `Review`, `OperatorProfile`. |
| `src/lib/utils.ts` (19 lines) | **Yes (100%)** | Move `formatNPR`, `formatDate` to `packages/core/`; add `formatUSD`, `calculateNights`, permit/VAT calculators. |
| Filter/Sort & Pricing Logic (`SearchResultsPage.tsx:76-158`, `CheckoutPage.tsx:60-80`) | **Yes (after extraction)** | Currently trapped inside JSX components. Extract pure functions into `packages/core/` so Web and Expo share identical pricing & filter rules. |
| `src/data/mockData.ts` (1,285 lines) | **Seed/Fixtures only** | Keep as dev/test fixtures; replace with typed API client (TanStack Query + offline persistence). |
| `src/App.tsx` Routing (`useState<AppView>`) | **Rewrite (100%)** | Replace with URL routing on Web (`react-router-dom` v7 or Next.js) and **Expo Router** (file-based deep-linking) on Mobile. |
| `src/components/**/*.tsx` (20 files) | **Web-only / Refactor** | Uses DOM/Tailwind (`div`, `select`, `1,403` hardcoded hexes). Refactor Web components onto shared UI primitives; build native screens in `apps/mobile` using RN primitives (`View`, `Pressable`, `FlashList`, NativeWind/StyleSheet). |

---

## 4. Navigation Model & Routing Strategy

### Web Routing (Replacing `useState<AppView>`)
- `/` — Home Discovery
- `/search/:category` (`?q=&dest=&minRating=&maxPrice=...`) — Search & Filters
- `/tours/:id`, `/hotels/:id`, `/buses/:id`, `/activities/:id` — Detail Pages
- `/checkout` — Checkout (guarded or state-persisted via session/draft ID)
- `/bookings/:id/success` — Confirmation & Voucher
- `/trips`, `/profile`, `/saved` — Customer Account
- `/partner/*` — Authenticated Supplier Portal
- `/admin/*` — Authenticated Ops Admin Console

### Native Mobile Navigation (Expo Router — iOS HIG & Material 3)
- **Bottom Tabs (4 tabs)**:
  1. `Explore` (Home + quick category pills)
  2. `Search` (or `Saved` / `Wishlist`)
  3. `My Trips` (Offline-cached active vouchers + QR codes)
  4. `Profile` (Account, currency NPR/USD, emergency contact, helpline)
- **Stack Push**: Category Results → Listing Detail → Seat/Room Picker → Checkout → Confirmation (native swipe-back on iOS, hardware back on Android).
- **Native Bottom Sheets**: Filters, Date/Guest Pickers, Payment Method Handoff, E-Voucher QR Modal.
- **Deep Links**: `ghumio://trips/:id` and `https://ghumio.com/tours/:id` for SMS/WhatsApp ticket links and eSewa/Khalti/Fonepay payment callbacks.

---

## 5. Phased Migration Path
1. **Extract Core & Tokens**: Pull types, pricing, filter logic, and design tokens out of `src/` into `packages/core` and `packages/tokens`.
2. **Fix Web Routing & Primitives**: Replace `useState<AppView>` with URL routing; refactor hardcoded hexes to tokens.
3. **API + Auth + Payment Gateway Integration**: Connect backend REST/GraphQL + OTP auth + eSewa/Khalti/Fonepay SDKs.
4. **Bootstrap `apps/mobile` (Expo)**: Share `packages/core` & `packages/tokens`, implement customer-only native flows (Explore, Search, Detail, Seat Map, Wallet Checkout, Offline Trips).
