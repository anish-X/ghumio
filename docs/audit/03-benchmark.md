# Audit 3 — Competitive Benchmark

> **Methodology & Verification**: Ghumio flows are **VERIFIED** directly from `src/`. Competitor UX patterns for **Airbnb**, **Booking.com**, **Viator / GetYourGuide (GYG)**, and **Sasto Tickets / Nepal local bus & wallet UX** are synthesized from published UX analyses retrieved via web search (cited below). Because live competitor apps were not interactively tested in-session, competitor-specific UI details not directly observed are marked **REPORTED (cited source)** or **ASSUMED**.

---

## 1. Flow-by-Flow Comparison

### A. Search, Discovery & Filtering
| Dimension | Ghumio (VERIFIED) | Airbnb & Booking.com (REPORTED) | Viator / GetYourGuide (REPORTED) | Sasto Tickets / Nepal Bus UX (REPORTED) |
| :--- | :--- | :--- | :--- | :--- |
| **Search Entry** | 4-tab hero (`HeroSearch.tsx`); `tourTravelers`, `hotelGuests`, `busPassengers` states are unused. | Airbnb: vibe/category chips + flexible dates. Booking.com: utility-first multi-tab bar capturing adults/children/rooms upfront [1]. | Category collections + destination autocomplete. | Bilingual English/Nepali city search + explicit boarding point selection [4]. |
| **Post-Search Editing** | No text search bar on `SearchResultsPage.tsx`; must return Home to edit query. | Persistent compact search pill at top of results on both web and mobile. | Persistent search bar + date picker on results. | Inline route/date switcher above bus list. |
| **Mobile Filters** | Broken parity: mobile drawer (`SearchResultsPage.tsx:673-707`) only has price slider; desktop has difficulty, property type, coach class, rating. | Airbnb: full-screen filter modal with histograms & "Guest Favorites" [1]. Booking.com: filter bottom sheets with live result counts [1]. | Full granular filter sheets (duration, inclusions, traveler type) [2]. | Horizontal quick-filter chips (Departure time, AC/Sofa, Operator) + bottom sheet [4]. |
| **Map View** | **NOT PRESENT** (only text coordinates in `mockData.ts`). | Split-view / toggleable interactive map with price pins. | Map view for meeting points & attractions [2]. | Boarding point map pins (Gongabu, Kalanki, Sorhakhutte) [4]. |

### B. Listing Detail & Trust Signals
| Dimension | Ghumio (VERIFIED) | Airbnb & Booking.com (REPORTED) | Viator / GetYourGuide (REPORTED) | Sasto Tickets / Nepal Bus UX (REPORTED) |
| :--- | :--- | :--- | :--- | :--- |
| **Reviews** | Aggregate score + count only (`TourDetailPage.tsx:100`); zero written reviews. | Sub-ratings (cleanliness, location, staff), keyword highlights, verified stay reviews [1]. | Traveler photos + curated review snippets (*"Guide was exceptional"*) [2]. | Operator punctuality & bus condition ratings. |
| **Host / Operator Profile** | Static non-clickable box (`TourDetailPage.tsx:262-280`). | Clickable Host profile with identity verification, response rate, bio [1]. | Operator details + clear redemption instructions [2]. | Bus counter phone number & boarding landmark [4]. |
| **Price & Availability** | `HotelDetailPage.tsx:34` hardcodes `nights = 3`; NPR-only; no scarcity/real-time check. | Upfront total price before taxes; dynamic date-based totals [1]. | Date calendar with per-day pricing, remaining spots, *"Free cancellation"* badge near CTA [2]. | Live seat matrix (`2x1` / `2x2`), gender-aware seat cues for solo female travelers [4]. |
| **Wishlist / Save** | Heart icon fires a toast only (`TourDetailPage.tsx:41-43`). | Persistent saved wishlists shareable with travel companions. | Saved wishlist synced across devices. | Saved frequent passenger profiles [4]. |

### C. Checkout, Payments & Post-Booking
| Dimension | Ghumio (VERIFIED) | Airbnb & Booking.com (REPORTED) | Viator / GetYourGuide (REPORTED) | Sasto Tickets / Nepal Bus UX (REPORTED) |
| :--- | :--- | :--- | :--- | :--- |
| **Checkout Friction** | Hardcoded `"Aarav Sharma"` (`CheckoutPage.tsx:38`); card option has no card fields; Fonepay QR unusable on single mobile device. | Saved cards, Apple Pay / Google Pay one-tap checkout [1]. | Express wallet checkout + "Reserve Now, Pay Later" [2]. | Prominent eSewa & Khalti tabs with **app deep-linking** + server-to-server payment verification fallback [3][4]. |
| **Offline & Sharing** | Volatile `useState` bookings; fake PDF download toast (`BookingSuccessPage.tsx:29-31`). | Offline-accessible itinerary in mobile app. | Offline ticket QR in app. | Locally cached QR ticket + **1-tap WhatsApp/Viber share** + SMS fallback [4]. |

---

## 2. What Ghumio Should Copy vs. Deliberately NOT Copy

### Copy (High-Impact for Nepal & Conversion)
1. **Booking.com / GYG Upfront Cancellation & Price Clarity**: Place plain-language cancellation cutoffs and full fee/permit breakdowns directly next to the primary CTA (`TourDetailPage`, `CheckoutPage`), and fix `nights` / nationality-tier math immediately.
2. **Sasto Tickets / redBus Nepal Bus UX**: Show multiple city boarding points (Kalanki, Sorhakhutte, Gongabu) with departure times, add **saved passenger profiles**, **app deep-linking** for eSewa/Khalti/Fonepay with a *"Verifying payment — do not press back"* recovery state, **offline cached QR tickets**, and **1-tap WhatsApp/Viber sharing** [4].
3. **Viator / GYG Verified Reviews & Scarcity Grounding**: Show real written trekker reviews with trek date and guide/value sub-scores, plus clickable Operator Profiles with NTB/HAN/CAAN license verification.
4. **Airbnb Persistent Search Pill & Filter Parity**: Keep search editable on `SearchResultsPage` and ensure mobile filter sheets expose every desktop filter.

### Deliberately NOT Copy
1. **Booking.com's Manipulative Dark-Pattern Urgency**: Avoid fake *"12 people are looking at this right now"* or flashing countdown banners — Booking.com itself has faced regulatory pushback over misleading urgency [1], and Nepal's high-trust trek/bus market relies on authentic operator credibility rather than pressure tactics.
2. **Airbnb's Heavy Discovery-First Onboarding for Bus Tickets**: Domestic bus travelers (`Sita Gurung`) have high immediate intent (Route + Date + Seat). Do not bury bus search behind lifestyle mood boards (`EscapeMoodSection.tsx`).
3. **Viator's Information-Dense Clutter**: Keep Ghumio's 4-vertical cards clean and scannable on 375px screens rather than packing 8+ badges per card.

---

## Sources
- [1] Airbnb & Booking.com UX patterns: [thebetterwebmovement.com](https://www.thebetterwebmovement.com/), [uxplanet.org](https://uxplanet.org/), [airbnb.com](https://www.airbnb.com/), [markhub24.com](https://markhub24.com/) (via search results).
- [2] Viator & GetYourGuide conversion patterns: [checkfront.com](https://www.checkfront.com/), [otalytics.com](https://www.otalytics.com/), [orioly.com](https://www.orioly.com/), [equipdash.com](https://www.equipdash.com/) (via search results).
- [3] eSewa & Khalti payment integration UX: [arjunjhukal.com.np](https://arjunjhukal.com.np/) (via search results).
- [4] Nepal bus booking & Sasto Tickets UX patterns: synthesized from search results on Sasto Tickets / Nepal bus booking & digital wallet UX.
