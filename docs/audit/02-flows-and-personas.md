# Audit 1 — User Experience: Personas, Flows & Friction Analysis

> **Audit Scope**: Codebase-verified walkthrough of Ghumio's primary user journeys (`src/`) + visual verification via **48 screenshots** across `375×812`, `768×1024`, and `1440×900` in `/docs/audit/screens/`.  
> **Evidence Standard**: Every UI claim is tagged **VERIFIED** (observed directly in source code or captured screenshots). No fabricated user metrics are included; a lightweight 5-user usability test plan is provided at the end.

---

## 1. Personas

### Persona A: Domestic Nepali Traveler — *Sita Gurung* (26, Pokhara / Kathmandu)
- **Context & Device**: Mid-range Android phone (e.g., 4GB RAM, 6.5" screen, 375px–390px logical width) on Ncell/NTC 4G with intermittent drops along the Prithvi Highway.
- **Primary Task**: Book a Saturday morning Kathmandu → Pokhara 2×1 VIP Sofa bus seat and a 2-night Lakeside stay, pay via eSewa or Fonepay QR, and retrieve the ticket offline at Sorhakhutte/Gongabu bus park.
- **Key Needs**: Fast load, phone-number/OTP login, clear boarding point pin, gender-aware or clear seat map, deep-linked eSewa/Khalti/Fonepay handoff, offline QR/SMS ticket, and Nepali/English clarity.

### Persona B: International Tourist — *Liam Carter* (34, Melbourne, Australia)
- **Context & Device**: iPhone 15 (iOS Safari) + MacBook Air, planning a 10–12 day Annapurna or Everest trek 2 months ahead.
- **Primary Task**: Compare trekking itineraries by difficulty, altitude, and inclusions (TIMS/ACAP permits, guide, meals), check real reviews and operator credentials, view prices in USD/NPR, pay via international Visa/Mastercard, and understand cancellation/weather-delay terms.
- **Key Needs**: Real trekker reviews, transparent USD conversion, clickable operator profile, clear permit/altitude/insurance details, reliable browser back-button/deep-links to share itineraries with travel partners.

### Persona C: Small Local Operator — *Pemba Sherpa* (41, Thamel, Kathmandu)
- **Context & Device**: Budget Android phone on the trail/in Thamel + shared office laptop.
- **Primary Task**: Onboard his trekking agency, publish a new Langtang trek package with departure dates and permit requirements, manage incoming bookings, assign guides, and track Nabil Bank payouts.
- **Key Needs**: Self-serve operator onboarding & KYC upload, ability to edit existing listings/prices/inventory, real departure calendar management, guide assignment persistence, and mobile-usable tables.

---

## 2. End-to-End Task Flow Walkthroughs

### Flow A: Domestic Bus + Stay Booking (*Sita Gurung* on Android)

| Step | Action | Screen / Component | Taps | Decision Points | Observed Friction & Trust Risks (VERIFIED unless noted) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| 1 | Open Ghumio, switch hero tab to **Bus Tickets** | `HeroSearch.tsx:141-170`, `293-355` | 1 | Route, Date | **Unused state (`busPassengers` at `HeroSearch.tsx:42`)**: Passenger count cannot be picked in hero. Route is a hardcoded `<select>` with only 3 pairs (`Kathmandu ⇄ Pokhara`, `Pokhara ⇄ Kathmandu`, `Kathmandu ⇄ Chitwan`) (`HeroSearch.tsx:318-320`) — cannot search other cities (Butwal, Biratnagar, Lumbini). |
| 2 | Tap **Search Buses** | `SearchResultsPage.tsx:577-613` | 1 | Coach class, Price, Departure time | **No text search bar** on `SearchResultsPage` after landing. **Broken mobile filter drawer**: `SearchResultsPage.tsx:673-707` only renders the `maxPrice` slider on mobile (`lg:hidden`), hiding Coach Class (`2x1 VIP Sofa`, `Super Deluxe`, `Tourist Express`) and Minimum Rating filters! **No departure-time filter** (morning vs night bus). |
| 3 | Tap bus card (**Pick Seat**) | `BusDetailPage.tsx:131-248` | 1 | Which seat(s), boarding point | **No date switcher on `BusDetailPage`** — user cannot see which date they are booking seats for (`BusDetailPage.tsx` has no date state!). Seat `3C` is pre-selected by default (`BusDetailPage.tsx:25`), risking accidental booking of `3C` if user taps another seat without unselecting `3C`. Every seat tap fires a `toast.success` (`BusDetailPage.tsx:45`), creating noisy toast spam on mobile. **No gender-seat indicator** or driver/counter phone number. |
| 4 | Tap **Proceed to Book Seats** | `CheckoutPage.tsx:176-397` | 1 | Contact info, Payment method | **Pre-filled fake user**: Form defaults to `"Aarav Sharma"`, `"aarav.sharma@example.com"`, `"+977 9841234567"` (`CheckoutPage.tsx:38-40`) with no login/OTP auth! User must manually overwrite all 3 fields. **Same-device Fonepay QR trap**: Selecting Fonepay shows a static `QrCode` icon (`CheckoutPage.tsx:298-300`) — on a single mobile phone, a user cannot scan a QR code on their own screen without a "Save QR / Open Banking App" deep-link. **1.2s fake timeout** (`CheckoutPage.tsx:104-143`) with no real gateway redirect or pending-verification recovery. |
| 5 | Confirm & Pay → Confirmation → Retrieve Voucher at Bus Park | `BookingSuccessPage.tsx:24-165`, `MyTripsPage.tsx:232-282` | 2 | Save/Print/Share | **Fake PDF download**: `BookingSuccessPage.tsx:29-31` and `MyTripsPage.tsx:264-267` only fire a `toast.success` without generating or downloading a file. **No offline caching (Service Worker / localStorage)** — refreshing the page or losing 4G on the highway wipes any newly created booking (`App.tsx:38` uses volatile React `useState`). **No WhatsApp/Viber share**. |

**Summary (Flow A)**: **6 taps minimum**, **3+ major dead-ends/trust blockers** (missing mobile coach filters, missing bus date on detail page, volatile state / no offline voucher).

---

### Flow B: International Trek Discovery & Booking (*Liam Carter* on iOS / Desktop)

| Step | Action | Screen / Component | Taps | Decision Points | Observed Friction & Trust Risks (VERIFIED unless noted) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| 1 | Browse **Tours & Treks** or click **Upper Mustang / Everest** | `HeroSearch.tsx:177-232`, `DestinationGrid.tsx:50-285` | 1–2 | Region, Season | **Broken image**: `mockData.ts:130` references `/assets/places/everest.webp` (lowercase `e`), while `public/assets/places/Everest.webp` uses uppercase `E` — **404 broken image** on Linux/production servers. `tourTravelers` state (`HeroSearch.tsx:30`) is unused. |
| 2 | Review search results | `SearchResultsPage.tsx:465-523` | 0–2 | Difficulty, Budget, Duration | **NPR-only pricing** (`formatNPR` in `src/lib/utils.ts:7-16`): International tourists have no USD/EUR currency toggle. **No duration filter** (e.g., 3-day vs 14-day trek) and **no map view**. |
| 3 | Inspect trek details | `TourDetailPage.tsx:29-399` | 3–5 | Itinerary, Inclusions, Operator trust, Date/Trekkers | **No individual reviews**: Only aggregate `4.9 (128 verified trekker reviews)` (`TourDetailPage.tsx:100`) — zero written reviews, photos, or traveler breakdown. **Fake Share & Wishlist buttons**: `TourDetailPage.tsx:37-43` only show toasts; Share does not copy URL (`useState` routing has no URLs anyway!), Heart does not persist saved state. **Non-clickable provider card** (`TourDetailPage.tsx:262-280`): Cannot inspect operator profile or license details. **Small +/- stepper buttons** (`w-7 h-7` = 28×28px at `TourDetailPage.tsx:331,339`), below 44×44px touch target. **Hardcoded `nights = 3`** if booking a hotel alongside (`HotelDetailPage.tsx:34`) ignores selected check-in/out dates! |
| 4 | Proceed to Checkout & Pay | `CheckoutPage.tsx:188-513` | 3–4 | Passport name, Nationality, Card vs Fonepay, Promo | **No card input fields**: Selecting `"Credit / Debit Card"` (`CheckoutPage.tsx:353-367`) renders zero card number/expiry/CVV fields or Stripe/2C2P redirect — clicking Confirm immediately "succeeds". **Browser Back button breaks**: Pressing Back in browser exits the entire site or loses state because `App.tsx:37` uses `useState<AppView>` with zero URL/History API sync. |

**Summary (Flow B)**: **8–12 taps**, **critical trust gaps** (no written reviews, no USD display, fake Share/Save, no browser Back support, broken `everest.webp` path).

---

### Flow C: Local Operator Managing Inventory (*Pemba Sherpa*)

| Step | Action | Screen / Component | Taps | Decision Points | Observed Friction & Trust Risks (VERIFIED unless noted) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| 1 | Open **Supplier Portal** | `Header.tsx:56-62`, `198-210`, `SupplierPortalPage.tsx:30` | 1–2 | Role access | **Zero authentication / role gating**: Any anonymous customer can click "Portals → Supplier Dashboard" in the public header (`Header.tsx:56-62, 180-226`) and access `"Highland Sherpa Explorations"` financial payouts (`Nabil Bank A/C 01900175002931`, `SupplierPortalPage.tsx:369-370`) and customer bookings! **No onboarding/KYC flow** exists. |
| 2 | Assign guide to incoming booking | `SupplierPortalPage.tsx:217-244` | 1 | Which guide? | **Mock-only action**: Clicking `Assign Guide` (`SupplierPortalPage.tsx:218`) fires `toast.success('Guide Ram Sherpa assigned...')` without any guide selector or state update. |
| 3 | Publish new listing | `SupplierPortalPage.tsx:138-144`, `412-496` | 5–6 | Title, Type, Price, Region | **Severely incomplete form**: Modal only captures 4 fields (Title, Service Type, Base Price, Region) — no photos, no itinerary, no inclusions, no TIMS/ACAP permit upload, no cancellation policy. **Edit button is dead** (`SupplierPortalPage.tsx:301` only fires a toast). |
| 4 | Manage Departure Calendar | `SupplierPortalPage.tsx:316-355` | 1–2 | Open/Lock date | **Hardcoded static month**: Shows `"November 2026"` with 30 hardcoded buttons (`SupplierPortalPage.tsx:335-352`) that only fire `toast.info` and cannot actually block dates or change pricing. **Broken mobile table layout (VERIFIED in `supplier-listings-mobile.png`)**: `My Listings` table (`SupplierPortalPage.tsx:272`) lacks `overflow-x-auto` inside an `overflow-hidden` card, slicing `TOTAL BOOKINGS` in half and cutting off `GROSS REVENUE`, `STATUS`, and the `Edit` button completely on 375px mobile. |

---

## 3. Steps That Can Be Removed / Consolidated

1. **Remove fake "Portals" & "Admin" links from Customer Header** (`Header.tsx:55-71, 180-226`): Move Supplier/Admin behind authenticated `/partner` and `/admin` routes, decluttering the customer top bar.
2. **Eliminate redundant Hero → Search transition friction**: Allow direct date/traveler carry-over from `HeroSearch` (`tourTravelers`, `hotelGuests`, `busPassengers` currently unused at `HeroSearch.tsx:30,36,42`) straight into detail widgets so users don't re-enter dates/guests on `TourDetailPage` or `HotelDetailPage`.
3. **Remove noisy per-seat selection toasts** (`BusDetailPage.tsx:45`): Visual seat highlight + sticky summary bar is sufficient feedback without stacking `sonner` toasts on every tap.

---

## 4. Lightweight Usability Test Plan (No Real User Data Invented)

Because no real user telemetry or usability sessions exist yet, run a **5-user moderated usability test** (3 domestic Nepali travelers on mid-range Android + 2 international travelers on iOS/desktop) before Phase 2 launch:

| # | Participant Profile | Task Prompt | Success Criteria |
| :--- | :--- | :--- | :--- |
| 1 | Domestic Android user | "Find a VIP Sofa bus from Kathmandu to Pokhara for next Saturday under NPR 2,000, pick seat 4A, and complete booking with eSewa." | Completes without getting stuck on filters, pre-selected `3C`, or Fonepay QR confusion; understands how to retrieve ticket offline. |
| 2 | Domestic Android user | "Cancel your upcoming Pokhara trip in My Trips and verify the refund terms." | Finds My Trips, reads exact NPR refund amount, confirms cancellation in ≤3 taps. |
| 3 | International tourist | "Compare 2 Annapurna treks, check what permits are included, see the price in USD, and save your favorite." | Finds permit inclusions, views converted price, saves item to wishlist and retrieves it. |
| 4 | International tourist | "Book a 4-night Lakeside hotel stay and use the browser Back button mid-checkout to change your room." | Nights/total update dynamically from dates; Back button returns to `HotelDetailPage` without losing context. |
| 5 | Local tour operator | "Log into the Supplier Portal on your phone, add a new 5-day trek with photos, and block out Nov 14." | Completes listing creation without horizontal scroll overflow; date block persists. |
