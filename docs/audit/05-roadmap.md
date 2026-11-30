# Phased Production Roadmap — Ghumio

> Built from verified findings in `01-findings.md` and platform architecture in `04-platform-architecture.md`. Each phase has explicit scope, exit criteria, and risks.

---

## Phase 1: Foundations (Routing, Design System, Accessibility & Quick P0 Fixes)
**Scope**:
- Replace `useState<AppView>` routing (`src/App.tsx:37`) with URL-based routing (`react-router-dom`) supporting deep links and browser Back/Forward.
- Fix immediate P0/P1 defects:
  - `HotelDetailPage.tsx:34`: compute `nights` dynamically from check-in/check-out dates.
  - `mockData.ts:130`: fix `everest.webp` → `Everest.webp` asset path.
  - `SearchResultsPage.tsx:673-707`: restore full category & rating filters in mobile filter drawer.
- Create `packages/tokens` + `src/components/ui/` primitives (`Button`, `Input`, `Modal`/`Sheet`, `Card`, `Badge`, `PriceDisplay`, `RatingDisplay`, `EmptyState`, `Skeleton`) and migrate the `1,403` hardcoded hex occurrences.
- Fix WCAG 2.2 AA & `mobile-native` basics: replace 15 clickable `<div>`s with `<button>`/`<a>`, add `role="dialog"` + focus trap to 4 modals, bump steppers (`28×28px`) to `≥44×44px`, add `prefers-reduced-motion`, `viewport-fit=cover`, `hoverOnlyWhenSupported`, and `16px` mobile inputs.
- Extract domain types, pricing, and filter logic into `packages/core`.

**Exit Criteria**:
- All 12 views reachable via shareable URLs; browser Back works across every flow.
- `0` hardcoded `[#...]` hex classes in `src/components/`; `0` clickable `<div>`s without button/link semantics.
- Automated `axe-core` / Lighthouse Accessibility score `≥ 90` on Home, Search, Detail, and Checkout.
- `npm run build` passes with ESLint + TypeScript strict mode.

**Risks**:
- Refactoring 1,403 hex classes without visual regressions (mitigate via component-by-component migration and Playwright visual snapshots).

---

## Phase 2: Core Customer & Operator Flows (Auth, Search, Bus, Checkout, Persistence)
**Scope**:
- Implement Phone + OTP-first auth (plus Email/Google for international tourists) and protect `/partner` & `/admin` routes (removing public portal links from customer `Header.tsx:55-71, 180-226`).
- Connect real backend APIs / persistent state (no volatile `useState` bookings).
- Upgrade Search & Detail flows:
  - Add editable search bar on `SearchResultsPage`, wire unused `HeroSearch` traveler/guest states, add duration filter for treks & departure-time filter for buses.
  - Fix `BusDetailPage`: pass travel date, remove default `3C` pre-selection, add boarding point landmarks/phone & optional gender-seat indicator.
  - Implement NPR / USD currency toggle (`packages/core`).
- Productionize Checkout & Vouchers:
  - Real eSewa, Khalti, Fonepay QR (with mobile "Save QR / Open App" deep-link), and Card gateway integration + *"Verifying payment"* recovery state.
  - Real offline-cached QR/PDF voucher (`MyTripsPage`, `BookingSuccessPage`) + 1-tap WhatsApp/Viber share.
- Wire dead Supplier & Admin actions (Edit listing modal, guide assignment state, dynamic calendar, Admin search & refund state).

**Exit Criteria**:
- End-to-end booking completes with real persisted booking record, survives page refresh/offline mode, and generates a verifiable QR voucher.
- Run the 5-user usability test (`02-flows-and-personas.md` §4); all 5 participants complete primary tasks without blocker errors.

**Risks**:
- Payment gateway sandbox/callback edge cases on intermittent Nepali 3G/4G networks (mitigate with idempotent order IDs and server-to-server `verify` polling).

---

## Phase 3: Trust, Safety & Marketplace Features
**Scope**:
- Verified traveler reviews system (written reviews, photos, guide/cleanliness/value sub-ratings) on Tour, Hotel, Bus, and Activity detail pages.
- Clickable Operator / Host Profile pages displaying NTB/HAN/CAAN/TIMS verification status, response rate, and operator listing catalog.
- Persistent Wishlist / Saved Trips synced to user account.
- Nationality-tiered pricing & TIMS/ACAP/Restricted Area permit notice & document collection at checkout.
- Traveler-to-Operator messaging / inquiry and "Report listing / Support ticket" flows.
- Interactive Map View for Hotels & Activities + Bus boarding points.
- Self-serve Supplier Onboarding & KYC document upload portal.

**Exit Criteria**:
- Every listing displays verified reviews (or explicit "New listing — 0 reviews yet" state) and a clickable verified operator profile.
- Nationality selection (`Nepali`, `SAARC`, `International`) dynamically adjusts permit/park fees where applicable.

**Risks**:
- Fake review spam or unverified operator onboarding (mitigate by gating review submission strictly to `completed` bookings and requiring Admin KYC approval before listing publication).

---

## Phase 4: Native Mobile Apps (Expo / React Native — Android & iOS)
**Scope**:
- Bootstrap `apps/mobile` with Expo SDK + Expo Router sharing `packages/core` and `packages/tokens`.
- Build native customer screens: Explore, Search + Filter Bottom Sheets, Detail Pages, Interactive Bus Seat Map, Native Checkout (deep-linked eSewa/Khalti/Fonepay + Apple/Google Pay), Offline My Trips QR Wallet, and Push Notifications (departure reminders, boarding alerts).
- Implement iOS HIG & Material 3 platform conventions (4-tab navigation, native stack swipe-back / Android hardware back, safe-area insets, haptic feedback on seat/booking confirmation).

**Exit Criteria**:
- TestFlight (iOS) and Google Play Internal Testing (Android) builds pass smoke tests on physical mid-range Android (e.g., 4GB RAM) and iPhone hardware.
- Offline My Trips opens and renders valid QR tickets in Airplane Mode.

**Risks**:
- Wallet app deep-link return URLs behaving differently across Android OEMs (Xiaomi/Samsung WebView/browser handoff).

---

## Phase 5: Polish, Performance, Localization & Testing
**Scope**:
- Performance optimization: route-level code splitting, WebP/AVIF self-hosted images, `loading="lazy"`, skeleton loaders, bundle budget `< 180KB` gzipped initial JS on Web.
- Nepali (`नेपाली`) language translation + Bikram Sambat (BS) date display option for domestic users.
- Automated QA suite: Vitest unit tests (`packages/core` pricing/filters), Playwright E2E web tests, Detox/Maestro mobile E2E flows, and visual regression checks at `375×812`, `768×1024`, `1440×900`.

**Exit Criteria**:
- Core Web Vitals pass on throttled 4G mobile (`LCP < 2.5s`, `INP < 200ms`, `CLS < 0.1`).
- Zero P0/P1 findings open; CI runs unit, E2E, typecheck, and a11y checks on every PR.

**Risks**:
- Nepali Unicode string expansion breaking tight mobile card layouts (mitigate with flexible wrapping and testing `ne` locale across 375px viewports).
