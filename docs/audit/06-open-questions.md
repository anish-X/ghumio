# Open Product & Architecture Questions

These decisions cannot be inferred from the current codebase (`src/`) or `AGENTS.md` and require product owner / stakeholder input before Phase 2 implementation begins:

1. **Merchant-of-Record & Payment Settlement Flow**:
   - Will Ghumio collect 100% of funds into Ghumio's merchant account (Fonepay/eSewa/Khalti/Card) and settle net payouts to operators bi-weekly (as mocked in `SupplierPortalPage.tsx:363-404` with a 10% platform fee), or split payments at checkout?
   - What is the exact handling for `"Pay at Departure Desk / Hotel Check-in"` (`CheckoutPage.tsx:369-384`) — is a partial deposit required to prevent no-shows on limited bus seats?

2. **Nationality-Tiered Pricing & Permit Automation**:
   - `CheckoutPage.tsx:230-241` asks for `Nationality` (`Nepali`, `International`, `SAARC`), but pricing never changes. Should treks, national park entries (Chitwan, Sagarmatha, ACAP), and restricted permits (Upper Mustang) automatically apply official Nepal government fee tiers by nationality?
   - Will Ghumio collect passport scans/photos at checkout to file TIMS/ACAP permits on behalf of operators, or leave permit filing to the operator?

3. **Foreign Card Acquiring & Multi-Currency Settlement**:
   - Which payment gateway will process international Visa/Mastercard/Amex in USD/NPR (e.g., 2C2P, Himalayan Bank CyberSource, Stripe via foreign entity)?
   - Should international tourists be charged in USD or shown USD as an estimate while settling in NPR?

4. **Bus Inventory Source of Truth**:
   - Will bus seat maps (`BusDetailPage.tsx`) be managed natively inside Ghumio's Supplier Portal, or synced via API with existing Nepali bus counter/fleet software? Real-time seat locking (e.g., 10-minute cart hold) depends on this.

5. **Cancellation & Weather-Delay Policy (Nepal Mountain Reality)**:
   - Domestic flights (Lukla, Jomsom) and mountain highways (Prithvi Highway landslides, as referenced in `AdminDashboardPage.tsx:336`) face frequent weather disruptions. What is Ghumio's standard force-majeure refund vs. reschedule-credit policy across tours, buses, and hotels?

6. **Web SEO & SSR Requirement**:
   - The current web prototype is a client-side Vite SPA (`index.html`). For international tourists discovering treks via Google Search, should `apps/web` migrate to **Next.js (SSR/SSG)** in Phase 1/2, or remain a Vite SPA with pre-rendered marketing pages?

7. **Bilingual Nepali (`नेपाली`) & Bikram Sambat (BS) Priority**:
   - Is Nepali language + BS calendar required for v1 domestic launch, or acceptable in Phase 5 after English v1 ships?

8. **Supplier Mobile App vs. Responsive Web**:
   - Will small local operators (`Pemba Sherpa`) manage bookings and guide assignments solely via a mobile-responsive web portal, or do they need a dedicated "Ghumio Partner" mobile app / WhatsApp bot notifications for instant booking confirmation?
