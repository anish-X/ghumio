# Executive Summary — Ghumio Product & UX Audit

> **Status**: Audit Only (no source code modified).  
> **Evidence Basis**: Complete static analysis of `src/`, `public/`, `package.json`, `tailwind.config.js`, and `AGENTS.md`, **plus live headless Chromium verification and 48 screenshots across 3 viewports (`375×812`, `768×1024`, `1440×900`)** saved in `/docs/audit/screens/` with **0 console errors**.

---

## Plain-Language Verdict

Ghumio's current web prototype looks visually cohesive on the surface and demonstrates the 4-vertical Nepal marketplace concept (Tours, Hotels, Buses, Activities) plus Supplier and Admin views. **However, it is strictly a fragile visual demo, not a production-ready foundation.** Under the hood, navigation breaks the browser Back button, hotel pricing ignores selected dates, mobile users lose almost all search filters, customer bookings disappear on refresh, anyone can click into the Admin & Supplier bank details from the public header, and the design system is bypassed in **1,403** places.

---

## Top 10 Findings

1. **No Real Routing (`F-01`, P0)**: `src/App.tsx:37` uses `useState<AppView>` instead of URLs. Pressing the browser Back button exits the site, and links cannot be shared via WhatsApp/SMS or deep-linked from payment wallets.
2. **Zero Authentication & Publicly Exposed Admin/Supplier Bank Data (`F-02`, P0)**: `Header.tsx:55-71, 180-226` lets any visitor open the Supplier Portal (showing mock Nabil Bank & PAN numbers) and Admin Console. Checkout hardcodes `"Aarav Sharma"` (`CheckoutPage.tsx:38`).
3. **Hardcoded Hotel Nights Bug (`F-03`, P0)**: `HotelDetailPage.tsx:34` hardcodes `const nights = 3;`. Changing check-in/check-out dates never updates the total price.
4. **Broken Mobile Search Filters (`F-04`, P0)**: On mobile (`SearchResultsPage.tsx:673-707`), the filter drawer only shows a price slider — Trek Difficulty, Property Type, VIP Sofa Bus, Activity Genre, and Guest Rating filters vanish on phones.
5. **Broken Everest Image Path (`F-05`, P0)**: `mockData.ts:130` references `/assets/places/everest.webp` (lowercase `e`), while `public/assets/places/Everest.webp` uses uppercase `E` — a guaranteed 404 on Linux production servers.
6. **No Offline Vouchers & Volatile Bookings (`F-06`, P0)**: Bookings live in React `useState` (`App.tsx:38`) and vanish on refresh. "PDF Voucher" (`BookingSuccessPage.tsx:29-31`) only fires a toast. Travelers on Nepal highways/trails without 4G cannot access tickets.
7. **Severe Accessibility Failures (`F-07`, P0)**: 15 clickable `<div>` cards have no `role` or `tabIndex` (unreachable by keyboard/screen readers), 4 modals lack `role="dialog"` and focus traps, only 3 `aria-` attributes exist across 7,595 lines, and `prefers-reduced-motion` is absent.
8. **Nepal Payment & Bus UX Gaps (`F-08`, `F-09`, P1)**: Fonepay shows a static QR icon unusable on a single mobile device without a "Save QR / Open App" deep-link; Credit Card has zero input fields; `BusDetailPage.tsx` has no date display and pre-selects seat `3C` by default.
9. **Missing Marketplace Trust Signals (`F-10`, `F-13`, P1)**: Listings show aggregate review counts (`128 reviews`) with zero actual written reviews, operator cards aren't clickable, NPR-only pricing blocks international tourists from seeing USD, and nationality selection never adjusts permit fees.
10. **Bypassed Design System (`Audit 6`, P1)**: Components contain **1,403** hardcoded `[#...]` hex values vs. **0** uses of `tailwind.config.js` semantic tokens, with **0** shared UI primitives (`Button`, `Modal`, `Card`, `Skeleton`) and `102` instances of sub-12px micro-text.

---

## Biggest Risks to Production & Multi-Platform Launch

| Risk | Why It Matters |
| :--- | :--- |
| **Revenue & Trust Loss on Mobile** | Broken mobile filters, hardcoded 3-night hotel pricing, and single-device Fonepay QR traps directly cause checkout abandonment and wrong charges. |
| **Nepal Network Reality** | A 494KB unsplit JS bundle (`dist/assets/`), external Unsplash URLs, and zero offline voucher caching fail on intermittent 3G/4G along highways and trekking routes. |
| **Security & Data Exposure** | Without role-based auth and API separation, customer/supplier/admin boundaries do not exist. |
| **UI Rewrite Cost** | With 0 shared UI primitives and 1,403 hardcoded hex classes, styling changes or dark mode / native theming require touching every file manually. |

---

## Recommended Platform Decision

**Choose Option A: Monorepo with React Web (`apps/web`) + Expo / React Native (`apps/mobile`) + Shared TypeScript Domain (`packages/core`) & Design Tokens (`packages/tokens`).**

- **Why**: Keeps 100% of the team's React/TypeScript skillset, delivers native 60fps iOS/Android performance for domestic bus/wallet/offline-voucher users (where Capacitor WebViews lag on budget Android phones and PWAs struggle on iOS), and keeps Supplier/Admin portals web-only to avoid double maintenance.
- **Prerequisite**: Fix the Web app's routing, domain logic extraction, and design tokens **first** (Phase 1–2) before bootstrapping `apps/mobile` in Phase 4.

---

## Audit Deliverables Index
- `00-executive-summary.md` — Executive summary, top 10 findings, risks, platform decision
- `01-findings.md` — Heuristic & standards scorecard, 20 P0/P1/P2 findings, Nepal-fit & design system health
- `02-flows-and-personas.md` — 3 Nepal personas, end-to-end tap/friction tables, 5-user usability test plan
- `03-benchmark.md` — Comparison vs. Airbnb, Booking.com, Viator/GetYourGuide, and Sasto Tickets
- `04-platform-architecture.md` — Expo vs. Capacitor vs. Flutter vs. PWA trade-offs & migration plan
- `05-roadmap.md` — 5-phase production roadmap with scope, exit criteria, and risks
- `06-open-questions.md` — 8 product & business decisions requiring stakeholder input
- `screens/` — 48 verified screenshots (`*-mobile.png`, `*-tablet.png`, `*-desktop.png`) across 16 screens/tabs

---

### Additional Findings Verified from Live Screenshots (`375×812`, `768×1024`, `1440×900`)
- **Tablet Header Clipping (`F-21`, P0)**: At `768×1024` (`home-tablet.png`), enabling the desktop nav at `md:` (`Header.tsx:108`) overflows the header horizontally, slicing off `My Trips` and pushing the `Profile` (`AS`) button completely off-screen.
- **Supplier Listings Table Clipped on Mobile (`F-18`, P1)**: Confirmed in `supplier-listings-mobile.png` — `TOTAL BOOKINGS` is sliced in half and `GROSS REVENUE`, `STATUS`, and `Edit` controls are completely unreachable on `375px`.
- **Card Imagery & Mobile Wrapping (`F-22`, P2)**: Tour cards (`search-tours-mobile.png`, `tour-detail-mobile.png`) render flat geometric SVG mountains (`/assets/places/annapurna.svg`) rather than real photography; `tour-detail-mobile.png` wraps metadata with orphan `•` bullets; `bus-detail-mobile.png` wraps `02:15 PM` onto two lines.
