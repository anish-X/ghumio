# Ghumio — Baseline Visual & Design Critique

> **Scope**: Honest design critique of the 48 baseline screenshots in `/docs/audit/baseline/` (`375×812`, `768×1024`, `1440×900`) compared against `public/assets/ghumio.jpg` and `AGENTS.md`. Focused strictly on visual craft, brand fidelity, trust, and travel-marketplace usability—not code mechanics.

---

## 1. Consistency with the Ghumio Logo & Brand

- **Logo Lockup Redundancy (`home-desktop.png`, `home-mobile.png`)**: `public/assets/ghumio.jpg` already contains a vibrant orange/cyan "G" mark *plus* the `"Ghumio"` wordmark inside a white circle on an orange-yellow gradient frame. Placing that raster square inside a `40×40px` circle right next to a large HTML `"Ghumio"` wordmark creates an awkward double-logo effect where the tiny embedded text inside the avatar blurs into noise. A clean transparent SVG of **only the "G" symbol** should pair with the wordmark.
- **Rainbow Drift vs. Restrained Accents**: `AGENTS.md` explicitly warns *"Do not make the interface look like a rainbow"* and *"Avoid excessive gradients"*. Yet the hero headline (`home-desktop.png`, `home-mobile.png`) applies a 3-stop gradient (`#F45B18` → `#FFB91F` → `#1769F5`) across `"Himalayas, Stays & Journeys"`, making `"Stays &"` look washed-out amber-beige against the `#FFFCF7` warm canvas. Meanwhile, the search tabs assign 4 different bright icon colors (`#F45B18`, `#08C5C9`, `#1769F5`, `#FFB91F`), and `HeroSearch` renders ambient blur blobs behind the hero.
- **Header & Portal Chrome Instability**:
  - At `768px` (`home-tablet.png`, `search-tours-tablet.png`), the header runs out of horizontal room, visibly slicing `"My Trips"` in half and clipping `"Aarav S."` off the right edge.
  - On mobile (`admin-dashboard-mobile.png`), the Ops Admin header collides `"OPS ADMIN CONSOLE"` (wrapped across 3 lines), `"Nepal Operations Lead: Anish"`, and squishes the `"AD"` circle into a vertical pill.

---

## 2. Visual Hierarchy & Scanability

- **Hero Over-Texted on Mobile (`home-mobile.png`)**: Above the fold on `375×812`, the user hits: (1) a dark navy 2-line announcement bar, (2) a tall navbar, (3) a pill badge (`NEPAL'S TRAVEL MARKETPLACE`), (4) a 4-line headline, (5) a 5-line paragraph, and (6) 3 stacked trust pills—pushing the actual **search form inputs** to the bottom edge of the first screen. A traveler landing on mobile wants to search or browse immediately, not read 60 words of intro copy.
- **Noisy Card Metadata & Badges**:
  - `tour-detail-mobile.png` and `hotel-detail-mobile.png` wrap their rating/location/duration line onto 3 lines, leaving orphaned `•` bullet characters hanging alone at the end of lines.
  - `tour-detail-desktop.png` stacks three competing pill badges above the H1 (`Challenging Grade`, `Tea-house Trekking & High Altitude Pass`, `Nepal Bestseller`) in three different palettes.
- **Toast Collisions (`booking-success-mobile.png`, `my-trips-mobile.png`)**: Top-right `sonner` toasts sit directly over the sticky navbar on both mobile and desktop, obscuring the brand logo and primary navigation immediately after an action.

---

## 3. Image Quality — The Biggest Credibility Killer

- **Flat Geometric Clip-Art Replacing Real Nepal Photography**: Look at `search-tours-tablet.png`, `tour-detail-desktop.png`, `hotel-detail-desktop.png`, and `activity-detail-mobile.png`. High-ticket products like **NPR 1,45,000 Everest Base Camp** and **5-star Dwarika's Hotel Kathmandu** are represented by crude gradient-triangle `.svg` illustrations (white triangles for mountains, orange circles for suns, flat brown rectangles for pagodas, a literal clip-art bus in `my-trips-desktop.png`).
  - For a traveler spending $500–$1,500 on a Himalayan trek or heritage hotel, flat vector clip-art feels like an unfinished wireframe or scam placeholder—zero emotional pull and zero proof the property or trip exists.
- **Mismatched Bus Imagery (`booking-success-mobile.png`, `my-trips-desktop.png`)**: Newly booked buses fall back to a generic mountain stupa photo, while historical mock bus bookings show a yellow cartoon bus icon.

---

## 4. Does It Feel Distinctly Nepal-Specific or Generic?

- **Copy says Nepal, Visuals look Generic SaaS**: Apart from destination names (`Sorhakhutte`, `Fewa Lake`, `Chitwan`), `NPR` formatting, and the word `"Sherpa"`, the visual system relies on standard Tailwind SaaS rounded-`3xl` white cards, pill badges, and geometric clip-art.
- **High-Value Nepal Cues That *Do* Work**:
  - The **2×1 VIP Sofa / 2×2 Bus Seat Map** (`bus-detail-desktop.png`) is genuinely domain-appropriate and immediately legible—though undermined by an emoji `🎯` for the steering wheel (violating `AGENTS.md` §5: *"Do not use: Emoji as the main icon system"*).
  - The **Daily Altitude Tag** and **ACAP / TIMS / IRD** compliance cards (`admin-dashboard-tablet.png`) signal real Nepal context, even if currently static.
- **What Feels Missing**: Real Nepali landscape/architecture photography, clear trekking elevation/season cues on cards, bilingual place/station recognition, and authentic local payment visual recognition (actual Fonepay/eSewa/Khalti trust marks instead of generic Lucide icons).

---

## 5. Trust Cues & Mobile Density

- **Trust Signals Look Self-Asserted**: `"100% Licensed Sherpa Guides"`, `"Verified Nepal Operator #NP-8821"`, and `"4.95 (142 verified trekker reviews)"` appear everywhere, yet clicking shows **no actual traveler reviews, photos, or license certificate details**. Repeating "Verified" without underlying proof lowers trust with skeptical international trekkers.
- **Mobile Density Failures**:
  - `supplier-listings-mobile.png` cuts off half the `My Listings` table horizontally, making `Gross Revenue`, `Status`, and `Edit` inaccessible.
  - `bus-detail-mobile.png` squeezes `Departure | 7h 30m | Estimated Arrival` into 3 columns so `02:15 PM` breaks across two lines.
  - `my-trips-mobile.png` breaks `NPR 1,260` across two lines and wraps `"View Voucher"` awkwardly beside `"Cancel"`.
  - Conversely, `tour-detail-mobile.png` shows a sticky bottom booking bar (`NPR 1,37,000 | Book Expedition`), whereas `hotel-detail-mobile.png`, `bus-detail-mobile.png`, and `activity-detail-mobile.png` omit it, forcing mobile users to scroll past long descriptions to book.

---

## 6. What a Senior Travel Designer Would Change First

1. **Replace All SVG Clip-Art with Real Photography (or Clean Branded Photo Placeholders until Real Photos Land)**: Nothing damages conversion faster on a travel marketplace than cartoon triangles where Everest or Dwarika's Hotel should be.
2. **Strip the Hero Down to Intent**: Cut the hero text volume in half on mobile so the **Search Hub tabs + inputs sit comfortably above the fold** at `375×812`, remove the 3-color gradient text on `"Himalayas, Stays & Journeys"`, and fix the logo to an icon-only mark beside the HTML wordmark.
3. **Fix Responsive Breakpoint Collisions**: Move desktop nav to `lg:` so `768px` tablets don't clip the header; wrap or card-ify mobile Supplier tables; move mobile toasts out of the sticky header zone; fix wrapping time/currency/bullet rows.
4. **Prove Trust Instead of Claiming It**: Back every `"4.95 (142)"` score with real review snippets, and make operator badges open an operator credentials drawer/page.
5. **Unify Visual Restraint**: Pick one primary accent (`#F45B18` orange) for CTAs and `#101D45` navy for structural contrast, retiring multi-color decorative pill noise and emoji icons (`🎯`, `🔒`, `✓`, `🎟️`).
