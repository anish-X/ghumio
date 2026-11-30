# Ghumio — UX & Frontend Inventory

> Fact-based audit of the current repository state. No fixes or recommendations included.

---

## 1. PROJECT OVERVIEW

### Framework & Stack (`package.json`)

| Dependency / Tool         | Version               | Role                                                 |
| ------------------------- | --------------------- | ---------------------------------------------------- |
| React                     | `^19.0.0`             | UI library                                           |
| React DOM                 | `^19.0.0`             | DOM renderer                                         |
| TypeScript                | `^5.7.3`              | Static typing (`strict: true`)                       |
| Vite                      | `^6.1.0`              | Dev server (port `3000`) & bundler                   |
| `@vitejs/plugin-react`    | `^4.3.4`              | Vite React plugin                                    |
| Tailwind CSS              | `^3.4.17`             | Utility-first CSS framework                          |
| PostCSS / Autoprefixer    | `^8.5.2` / `^10.4.20` | CSS processing                                       |
| `lucide-react`            | `^0.475.0`            | Icon library                                         |
| `sonner`                  | `^2.0.1`              | Toast notifications                                  |
| `framer-motion`           | `^12.4.7`             | Listed in `package.json`, **not imported** in `src/` |
| `clsx` / `tailwind-merge` | `^2.1.1` / `^3.0.1`   | Classname merging (`src/lib/utils.ts`)               |

### Folder Structure (2 Levels Deep)

```text
.
├── AGENTS.md
├── index.html
├── package.json
├── package-lock.json
├── postcss.config.js
├── tailwind.config.js
├── tsconfig.json
├── vite.config.ts
├── ghumio.jpg
├── ghumiologo.jpg
├── dist/
│   ├── assets/
│   └── index.html
├── public/
│   └── assets/
└── src/
    ├── App.tsx
    ├── index.css
    ├── main.tsx
    ├── vite-env.d.ts
    ├── components/
    ├── data/
    ├── lib/
    └── types/
```

Subfolders under `src/components/`: `account/`, `admin/`, `checkout/`, `common/`, `details/`, `home/`, `search/`, `supplier/`.

### Skills, Design Rules, & Prompts Used for UI/UX Generation

- **Project Rules / Prompt File**: `AGENTS.md` (`/home/anish/ghumio/AGENTS.md`)
- **Installed Skills Directory**: `.agents/skills/` (47 skill folders: `animate`, `animate-expo`, `animation-vocabulary`, `apple-design`, `ask-sonner`, `banner-design`, `brand`, `brandkit`, `break-ui`, `design`, `design-dna`, `design-system`, `design-taste-frontend`, `design-taste-frontend-v1`, `emil-design-eng`, `find-animation-opportunities`, `find-skills`, `full-output-enforcement`, `genjutsu`, `gpt-taste`, `gsap-core`, `gsap-frameworks`, `gsap-performance`, `gsap-plugins`, `gsap-react`, `gsap-scrolltrigger`, `gsap-timeline`, `gsap-utils`, `high-end-visual-design`, `imagegen-frontend-mobile`, `imagegen-frontend-web`, `image-to-code`, `impeccable`, `improve-animations`, `industrial-brutalist-ui`, `minimalist-ui`, `mobile-native`, `motion-design`, `pick-ui-library`, `prototype`, `redesign-existing-projects`, `review-animations`, `slides`, `stitch-design-taste`, `ui-styling`, `ui-ux-pro-max`, `write-swift`).

<details>
<summary>Full Contents of AGENTS.md</summary>

```markdown
# AGENTS.md — Ghumio Project Instructions

## 1. Project Overview

Ghumio is a Nepal-focused travel marketplace that brings together:

- Tours and holiday packages
- Bus ticket bookings
- Hotels and stays
- Activities and events

The platform serves Nepali travelers, international tourists visiting Nepal, and travel businesses.

The current project priority is **frontend UI/UX only**.

The goal is to create a premium, thoughtful, responsive, client-presentation-ready travel marketplace.

Do not implement backend functionality unless explicitly requested.

---

## 2. Core Development Principles

Every agent working on this repository must follow these principles:

1. Inspect the existing project before making changes.
2. Preserve the existing architecture and conventions.
3. Prioritize excellent UI/UX over adding unnecessary features.
4. Build reusable components instead of duplicating UI.
5. Keep the application functional and runnable after every major change.

6. Use realistic mock data for frontend functionality.
7. Avoid unnecessary dependencies.
8. Do not introduce backend infrastructure.
9. Validate changes before committing.
10. Commit completed major milestones using meaningful Git messages.

Do not blindly rewrite the project, replace the framework, or introduce a new UI library without a strong reason.

---

## 3. UI-First Scope

The current scope is frontend implementation only.

### In scope

- Customer-facing marketplace
- Homepage and travel discovery
- Search and filtering
- Tour, hotel, bus, and activity detail pages
- Booking and checkout UI
- Customer account and My Trips
- Supplier dashboard UI
- Admin dashboard UI
- Responsive layouts
- Mock data
- Frontend interactions
- Design system
- Accessibility
- Motion and microinteractions
- Visual quality improvements

### Out of scope unless explicitly requested

- Backend APIs
- Database implementation
- Authentication infrastructure
- Real payment processing
- Real booking transactions
- Supplier integrations
- Inventory synchronization
- Real email or SMS delivery
- Production financial settlements
- Real customer or supplier data

Use local state and mock data to simulate interactions.

Never claim a simulated transaction is a real booking or payment.

---

## 4. Ghumio Brand Identity

The uploaded Ghumio logo is the source of truth for the visual identity.

Inspect the logo assets before modifying brand colors.

The brand includes:

- Vibrant orange
- Warm yellow
- Cyan / turquoise
- Bright blue
- Deep navy
- Warm off-white

Use these colors consistently throughout the application.

### Initial color tokens

:root {
--brand-orange: #f45b18;
--brand-yellow: #ffb91f;
--brand-cyan: #08c5c9;
--brand-blue: #1769f5;
--brand-navy: #101d45;

--brand-primary: #f45b18;
--brand-primary-hover: #df4810;

--background: #fffcf7;
--surface: #ffffff;
--surface-secondary: #f7f8fa;

--text-primary: #101d45;
--text-secondary: #657084;
--text-muted: #9299a8;

--border: #e8eaf0;
--border-strong: #d7dbe5;

--success: #15803d;
--warning: #b7791f;
--error: #dc2626;
--info: #1769f5;
}

These are initial values. Refine them based on the actual logo.

### Color usage

- Deep navy: primary text, headings, navigation.
- Orange: primary actions and important highlights.
- Blue: links, secondary interactions, selected states.
- Cyan: subtle accents.
- Yellow: occasional badges and promotional highlights.
- Warm off-white: primary page background.
- White: cards, panels, and elevated surfaces.

Do not make the interface look like a rainbow.

Use the vibrant logo colors as accents, not as the background of every component.

Avoid excessive gradients and multicolor effects.

---

## 5. Visual Design Direction

Ghumio should feel like a premium travel marketplace with a distinctive Nepal identity.

The interface must be thoughtful, human-designed, and visually polished.

Avoid generic AI-generated website patterns.

Do not use:

- Excessive gradients
- Glassmorphism everywhere
- Random decorative blobs
- Excessively rounded cards
- Huge empty hero sections
- Repetitive card layouts
- Unnecessary floating elements
- Generic SaaS styling for the customer experience
- Emoji as the main icon system
- Inconsistent spacing
- Random typography
- Excessive shadows
- Placeholder text
- Fake reviews or unsupported claims

Use:

- Strong visual hierarchy
- Intentional whitespace
- Consistent spacing
- High-quality travel imagery
- Clear typography
- Refined card layouts
- Thoughtful navigation
- Meaningful microinteractions
- Accessible contrast
- Responsive layouts
- Consistent component states

Use Inter, Manrope, Plus Jakarta Sans, or an existing suitable project font.

Do not introduce a new font unnecessarily.

---

## 6. UX Principles

Design for real users booking travel in Nepal.

Prioritize:

- Easy discovery
- Clear navigation
- Trust and transparency
- Simple booking flows
- Clear pricing
- Clear cancellation information
- Understandable availability
- Mobile usability
- Fast visual comprehension
- Accessible controls

Avoid unnecessary steps.

Every page should have a clear primary action.

Every visible interactive element must perform a meaningful action.

Do not create buttons that look functional but do nothing.

Use appropriate loading, empty, error, disabled, and success states.

Use realistic Nepal-specific examples and NPR pricing.

Clearly identify mock content where necessary.

---

## 7. Responsive Design

Every page must support:

- Desktop
- Laptop
- Tablet
- Mobile

Do not treat mobile as an afterthought.

Use responsive layouts intentionally.

Mobile experiences should include:

- Touch-friendly controls
- Compact navigation
- Responsive search
- Mobile filter drawers
- Appropriate sticky booking actions
- Clear checkout flows
- No horizontal overflow

Test representative viewport sizes whenever browser or visual testing tools are available.

---

## 8. Component Architecture

Follow the existing project structure.

Create reusable components for repeated patterns.

Examples:

- Header
- Footer
- Search panel
- Search fields
- Destination cards
- Tour cards
- Hotel cards
- Bus cards
- Activity cards
- Price displays
- Rating displays
- Booking panels
- Filter controls
- Buttons
- Inputs
- Dialogs
- Drawers
- Toasts
- Empty states
- Loading states

Use shared design tokens for colors, typography, spacing, borders, and shadows.

Avoid duplicated styles and unnecessary component abstractions.

Keep components maintainable and easy to modify.

---

## 9. Installed Skills and Agents

Before major UI work:

1. Inspect the available installed skills.
2. Read relevant skill instructions.
3. Identify which agents and tools can materially improve the task.
4. Use them for specific responsibilities.
5. Integrate their findings into the implementation.

Prioritize skills related to:

- Product design
- Design systems
- UX research
- Visual design
- Frontend architecture
- UI styling
- Responsive design
- Interaction design
- Motion
- Accessibility
- Visual review
- Frontend quality

Use relevant skills such as:

- `design`
- `design-dna`
- `design-system`
- `design-taste-frontend`
- `ui-ux-pro-max`
- `impeccable`
- `high-end-visual-design`
- `minimalist-ui`
- `image-to-code`
- `ui-styling`
- `prototype`
- `motion-design`
- `gpt-taste`
- `review-animations`

Discover additional skills when appropriate.

Do not invoke every available skill indiscriminately. Use relevant skills meaningfully.

Do not stop at planning or recommendations. Implement the improvements.

---

## 10. Motion and Interaction

Use motion to improve usability and perceived quality.

Appropriate examples:

- Hover transitions
- Button feedback
- Search panel transitions
- Drawer animations
- Dialog transitions
- Tab changes
- Booking step transitions
- Image gallery transitions

Animations should be subtle, fast, and purposeful.

Avoid distracting animations, excessive parallax, and animated gradients.

Respect `prefers-reduced-motion`.

Prioritize performance.

---

## 11. Git Workflow — Mandatory

Work in clear, validated phases.

After each major completed phase:

1. Inspect the Git status.
2. Review the diff.
3. Run available checks.
4. Fix errors.
5. Validate the UI.
6. Commit the completed work.

Do not wait until the entire project is finished to commit.

### Suggested commit messages

feat(ui): build Ghumio design foundation and homepage
feat(ui): build travel discovery and detail experiences
feat(ui): build customer booking and account flows
feat(ui): build supplier portal experience
feat(ui): build admin dashboard experience
polish(ui): refine Ghumio marketplace experience

### Git safety

- Never overwrite unrelated user changes.
- Never use destructive Git commands without explicit approval.
- Do not blindly run `git add .`.
- Inspect the diff before committing.
- Do not commit broken code intentionally.
- Do not amend existing commits unless explicitly requested.
- Do not commit secrets, credentials, or environment files.
- Keep the application runnable after each major milestone.

If validation fails, fix the issue before committing.

If the repository has existing uncommitted changes, preserve them.

---

## 12. Quality Assurance

Before declaring a task complete:

- Check for compilation errors.
- Check for runtime errors.
- Check the browser console when available.
- Test major interactions.
- Test responsive layouts.
- Review visual consistency.
- Check color usage against the Ghumio logo.
- Verify all primary buttons work.
- Check for broken images.
- Check for horizontal overflow.
- Review accessibility.
- Review the Git diff.

Use browser automation, screenshot tools, and visual review tools when available.

Never claim a test was performed if it was not.

---

## 13. Agent Communication

For substantial tasks, report:

### Completed

What was implemented.

### Design decisions

Important UI/UX decisions and why they were made.

### Validation

What was tested and what passed.

### Git

Commit hash and commit message.

### Next phase

The next logical implementation step.

Do not provide lengthy progress updates without useful information.

Do not stop for approval after every small task.

Ask for clarification only when an important product decision cannot reasonably be inferred.

---

## 14. Final Principle

**Ghumio is a travel marketplace, not a generic AI-generated dashboard.**

Every implementation decision should improve the quality of the product experience.

Prioritize:

1. Excellent customer UX
2. Strong visual identity
3. Consistent design system
4. Responsive frontend
5. Meaningful interactions
6. Maintainable implementation
7. Reliable Git workflow

Build a product that looks thoughtfully designed, feels trustworthy, and is ready to present to a client.

The current priority is UI/UX only.
```

</details>

### Platform & Responsiveness

- **Web-only**: Yes, Vite + React SPA (`index.html`, `src/main.tsx`).
- **Responsive**: Yes, uses Tailwind responsive breakpoints (`sm:`, `md:`, `lg:`), responsive grids, mobile header drawer (`Header.tsx`), mobile filter drawer (`SearchResultsPage.tsx`), and sticky mobile bottom booking bar (`TourDetailPage.tsx` only).
- **Mobile-native code**: NOT PRESENT.

---

## 2. SCREEN & FLOW INVENTORY

### Screens / Views (`AppView` union in `src/types/index.ts`, rendered in `src/App.tsx`)

| View Type         | Component                                                                                                                         | File Path                                                                |
| ----------------- | --------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------ |
| `home`            | `HeroSearch`, `DestinationGrid`, `FeaturedTours`, `BusRoutesSection`, `FeaturedStays`, `ActivitiesSection`, `TrustAndReassurance` | `src/App.tsx`, `src/components/home/*.tsx`                               |
| `search`          | `SearchResultsPage`                                                                                                               | `src/components/search/SearchResultsPage.tsx`                            |
| `tour-detail`     | `TourDetailPage`                                                                                                                  | `src/components/details/TourDetailPage.tsx`                              |
| `hotel-detail`    | `HotelDetailPage`                                                                                                                 | `src/components/details/HotelDetailPage.tsx`                             |
| `bus-detail`      | `BusDetailPage`                                                                                                                   | `src/components/details/BusDetailPage.tsx`                               |
| `activity-detail` | `ActivityDetailPage`                                                                                                              | `src/components/details/ActivityDetailPage.tsx`                          |
| `checkout`        | `CheckoutPage`                                                                                                                    | `src/components/checkout/CheckoutPage.tsx`                               |
| `booking-success` | `BookingSuccessPage`                                                                                                              | `src/components/checkout/BookingSuccessPage.tsx`                         |
| `my-trips`        | `MyTripsPage`                                                                                                                     | `src/components/account/MyTripsPage.tsx`                                 |
| `account-profile` | `ProfilePage`                                                                                                                     | `src/components/account/ProfilePage.tsx`                                 |
| `supplier-portal` | `SupplierPortalPage`                                                                                                              | `src/components/supplier/SupplierPortalPage.tsx`                         |
| `admin-dashboard` | `AdminDashboardPage`                                                                                                              | `src/components/admin/AdminDashboardPage.tsx`                            |
| _(Unused)_        | `EscapeMoodSection`                                                                                                               | `src/components/home/EscapeMoodSection.tsx` (not imported in `App.tsx`)  |
| _(Unused)_        | `TravelStorySection`                                                                                                              | `src/components/home/TravelStorySection.tsx` (not imported in `App.tsx`) |

### End-to-End User Flows (Existing in UI State)

1. **Traveler Discovery -> Search -> Detail -> Checkout -> Confirmation -> My Trips**:
   - Home search (`HeroSearch`) or destination/category click -> `SearchResultsPage` (client-side filter/sort) -> Detail page (`TourDetailPage` / `HotelDetailPage` / `BusDetailPage` / `ActivityDetailPage`) -> `CheckoutPage` (promo code `GHUMIO2026`/`NAMASTE`, 1.2s simulated payment) -> `BookingSuccessPage` -> `MyTripsPage` (booking added to React state `bookings`; supports viewing voucher modal and cancelling booking).
2. **Supplier Listing Creation**:
   - `SupplierPortalPage` -> "New Listing" modal -> appends to local `listings` state.
3. **Admin Listing Moderation**:
   - `AdminDashboardPage` -> "Listing Moderation" tab -> Approve / Request Info removes item from local `pendingListings` state with toast.

### Missing or Mocked-Only Flows

- **Authentication / Login / Signup**: NOT PRESENT (hardcoded user `"Aarav S."` / `"Aarav Sharma"`).
- **Host / Supplier Onboarding & KYC Upload**: NOT PRESENT (supplier is pre-logged-in as `"Highland Sherpa Explorations"`).
- **Real Payment Processing**: Mocked (`setTimeout` 1200ms in `CheckoutPage.tsx`).
- **E-Voucher PDF Download / Email / SMS**: Mocked (toast notifications only; `window.print()` on `BookingSuccessPage`).
- **Wishlist / Saved Items**: Mocked (heart button on `TourDetailPage` only triggers a toast; no saved list).
- **Reviews Submission / Reviews List**: NOT PRESENT (only aggregate `rating` and `reviewCount` numbers).
- **Admin Dispute Refund Action**: Mocked (toast only, does not update state).

### Navigation Structure

- **State-based routing**: Single `useState<AppView>` in `src/App.tsx` (no `react-router`, no URL path changes, no browser history/back-button sync, no deep links).
- **Customer Chrome**: Sticky `Header.tsx` (top announcement bar + category nav + My Trips badge + Profile button + Portals dropdown + mobile drawer) and `Footer.tsx`.
- **Dedicated Portals**: `supplier-portal` and `admin-dashboard` hide customer `Header`/`Footer` and render their own dark navy header with horizontal tab bars.

---

## 3. USER ROLES

| Role                                                 | Entry Point                                                                        | What They Can See / Do                                                                                                                                                                                                                                                                                                     |
| ---------------------------------------------------- | ---------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Traveler** (Default: `Aarav Sharma`)               | Default `home` view                                                                | Browse home sections, search & filter 4 categories (Tours, Hotels, Bus, Activities), select bus seats / hotel rooms / tour dates / activity slots, apply promo code, complete simulated checkout, view E-voucher, cancel confirmed bookings in `MyTripsPage`, edit profile/trekking preferences in `ProfilePage`.          |
| **Host / Supplier** (`Highland Sherpa Explorations`) | Header top bar / Portals dropdown / Mobile drawer / `TrustAndReassurance` / Footer | Access `SupplierPortalPage` with 4 tabs: Dashboard Overview (KPIs + incoming bookings table with "Assign Guide" toast), My Listings (view table, create new listing via modal, "Edit" toast), Departure Calendar (interactive Nov 2026 day grid with toast), Earnings & Bank Settlements (mock Nabil Bank & PAN/VAT info). |
| **Admin** (`Ops Admin Console: Anish`)               | Header top bar / Portals dropdown / Mobile drawer / `TrustAndReassurance` / Footer | Access `AdminDashboardPage` with 4 tabs: Platform Metrics (GMV, category volume bars, NTB/ACAP/IRD compliance status), Listing Moderation (approve/reject mock pending listings), Registered Operators (static list + non-functional search input), Disputes & Refunds (static item + "Approve Refund" toast).             |

---

## 4. DESIGN SYSTEM

### Tokens (`src/index.css` & `tailwind.config.js`)

- **Colors**:
  - Brand: `--brand-orange: #f45b18`, `--brand-orange-hover: #df4810`, `orange-subtle: #FFF2EB`, `--brand-yellow: #ffb91f`, `yellow-subtle: #FFF9EB`, `--brand-cyan: #08c5c9`, `cyan-subtle: #E6FAFB`, `--brand-blue: #1769f5`, `--brand-blue-hover: #0e56d1`, `blue-subtle: #EEF4FE`, `--brand-navy: #101d45`, `navy-light: #1A2A5E`, `navy-muted: #324068`.
  - Surfaces: `--bg-warm: #fffcf7`, `--surface: #ffffff`, `--surface-secondary: #f7f8fa`, `--surface-subtle: #f1f4f9`.
  - Text / Ink: `--text-primary: #101d45`, `--text-secondary: #57647e`, `--text-muted: #8f9bb3`.
  - Borders: `--border: #e8eaf0`, `--border-strong: #d7dbe5`.
  - Feedback: `--success: #15803d`, `--warning: #b7791f`, `--error: #dc2626`, `--info: #1769f5`.
- **Typography**: `"Plus Jakarta Sans"` (loaded via Google Fonts in `index.html`, weights 300–800), fallback `Inter, system-ui, -apple-system, sans-serif`.
- **Spacing**: Standard Tailwind spacing scale (`p-3` to `p-8`, `py-16 sm:py-24` for sections, `gap-4` to `gap-10`).
- **Radius**: `rounded-xl` (0.75rem), `rounded-2xl` (1rem), `rounded-3xl` (1.5rem), `rounded-full`.
- **Shadows (`tailwind.config.js`)**: `shadow-card`, `shadow-card-hover`, `shadow-float`, `shadow-dropdown`, plus custom `.card-hover-lift` in `src/index.css`.

### Reusable Components

- `src/components/common/Header.tsx`
- `src/components/common/Footer.tsx`
- Dedicated reusable UI primitives (Button, Card, Input, Modal, Badge, PriceDisplay, EmptyState): **NOT PRESENT** (repeated inline in page/section components).

### Hardcoded Styles vs. Tokens

- Components predominantly use **hardcoded hex values** in Tailwind arbitrary classes (e.g., `bg-[#FFFCF7]`, `text-[#101D45]`, `border-[#E8EAF0]`, `bg-[#F45B18]`) rather than the Tailwind theme aliases (`bg-surface`, `text-ink-primary`, `bg-brand-orange`) or CSS variables (`var(--brand-orange)`).

### Icons, Images, & Dark Mode

- **Icon Set**: `lucide-react` (`^0.475.0`), plus occasional inline Unicode/emoji (`✓`, `✗`, `🎯`, `📄`, `🔒`, `🛡️`, `🎟️`).
- **Image Handling**: Standard `<img>` tags with static local assets (`/assets/ghumio.jpg`, `/assets/places/*.jpg|svg|webp`) and external Unsplash URLs (`images.unsplash.com`) in `mockData.ts` and `CheckoutPage.tsx`.
- **Dark Mode Support**: **NOT PRESENT** (no `dark:` classes or `darkMode` config).

---

## 5. UX STATES COVERAGE

| Screen               | Loading                                  | Empty                                    | Error                                        | Offline     | Success                                             | No-Results                                | Validation Errors                                           |
| -------------------- | ---------------------------------------- | ---------------------------------------- | -------------------------------------------- | ----------- | --------------------------------------------------- | ----------------------------------------- | ----------------------------------------------------------- |
| `HeroSearch`         | NOT PRESENT                              | N/A                                      | NOT PRESENT                                  | NOT PRESENT | NOT PRESENT                                         | N/A                                       | NOT PRESENT                                                 |
| `SearchResultsPage`  | NOT PRESENT                              | PRESENT (via filter reset)               | NOT PRESENT                                  | NOT PRESENT | NOT PRESENT                                         | PRESENT (empty state card + Reset button) | N/A                                                         |
| `TourDetailPage`     | NOT PRESENT                              | NOT PRESENT                              | PARTIAL (falls back to `TOURS_DATA[0]`)      | NOT PRESENT | PARTIAL (toast on share/save)                       | NOT PRESENT                               | NOT PRESENT                                                 |
| `HotelDetailPage`    | NOT PRESENT                              | NOT PRESENT                              | PARTIAL (falls back to `HOTELS_DATA[0]`)     | NOT PRESENT | NOT PRESENT                                         | NOT PRESENT                               | NOT PRESENT                                                 |
| `BusDetailPage`      | NOT PRESENT                              | NOT PRESENT                              | PARTIAL (falls back to `BUSES_DATA[0]`)      | NOT PRESENT | PARTIAL (toast on seat select)                      | NOT PRESENT                               | PARTIAL (toast on booked seat / min 1 / max 6 seats)        |
| `ActivityDetailPage` | NOT PRESENT                              | NOT PRESENT                              | PARTIAL (falls back to `ACTIVITIES_DATA[0]`) | NOT PRESENT | NOT PRESENT                                         | NOT PRESENT                               | NOT PRESENT                                                 |
| `CheckoutPage`       | PRESENT (spinner on submit button, 1.2s) | NOT PRESENT                              | PARTIAL (invalid promo toast)                | NOT PRESENT | PRESENT (toast + redirects to `BookingSuccessPage`) | N/A                                       | PARTIAL (HTML `required` + toast on missing contact fields) |
| `BookingSuccessPage` | NOT PRESENT                              | NOT PRESENT                              | NOT PRESENT                                  | NOT PRESENT | PRESENT (confirmation screen)                       | NOT PRESENT                               | N/A                                                         |
| `MyTripsPage`        | NOT PRESENT                              | PRESENT (empty state per tab)            | NOT PRESENT                                  | NOT PRESENT | PRESENT (cancel toast)                              | PRESENT (same empty state)                | NOT PRESENT                                                 |
| `ProfilePage`        | NOT PRESENT                              | NOT PRESENT                              | NOT PRESENT                                  | NOT PRESENT | PRESENT (save toast)                                | N/A                                       | NOT PRESENT                                                 |
| `SupplierPortalPage` | NOT PRESENT                              | NOT PRESENT                              | NOT PRESENT                                  | NOT PRESENT | PRESENT (create/assign/edit toasts)                 | NOT PRESENT                               | PARTIAL (HTML `required` + toast if title empty)            |
| `AdminDashboardPage` | NOT PRESENT                              | PRESENT (empty moderation queue message) | PARTIAL (reject toast)                       | NOT PRESENT | PRESENT (approve/refund toasts)                     | NOT PRESENT                               | NOT PRESENT                                                 |

---

## 6. ACCESSIBILITY & PLATFORM

- **Touch Target Sizes**: Most buttons use `py-2` to `py-4` / `px-3` to `px-6`; bus seat buttons are `w-11 h-12` (44×48px). Small +/- stepper buttons on `TourDetailPage` and `ActivityDetailPage` are `w-7 h-7` (28×28px).
- **Contrast**: Primary text `#101D45` on `#FFFFFF`/`#FFFCF7` has high contrast; muted text `#8F9BB3` on white/light surfaces and white text over hero/card images rely on gradient overlays.
- **Font Scaling**: Standard Tailwind `rem` text classes (`text-xs`, `text-sm`, `text-base`, etc.) plus fixed `text-[10px]` / `text-[11px]` micro-labels.
- **Screen Reader Labels**: `aria-label` is present in 3 places in `Header.tsx` (`Ghumio Home`, `Main Navigation`, `Toggle Navigation Menu`). Clickable cards in `DestinationGrid`, `FeaturedTours`, `BusRoutesSection`, `FeaturedStays`, `ActivitiesSection`, `SearchResultsPage`, and `HotelDetailPage` use `<div onClick={...}>` without `role="button"` or `tabIndex`. Modals lack `role="dialog"`, `aria-modal`, and focus trapping.
- **Reduced Motion**: `prefers-reduced-motion` is **NOT PRESENT** in `src/index.css` or `tailwind.config.js`.
- **Platform Conventions (iOS HIG vs. Android Material)**: NOT PRESENT (web-only app).
- **Safe Areas, Keyboard Handling, Gestures**: NOT PRESENT (`viewport-fit=cover`, `env(safe-area-inset-*)`, swipe gestures not present).

---

## 7. MARKETPLACE-SPECIFIC FEATURES

| Feature                                        | Status           | Details                                                                                                                                 |
| ---------------------------------------------- | ---------------- | --------------------------------------------------------------------------------------------------------------------------------------- |
| Search                                         | PARTIAL          | `HeroSearch` routes with category/query/destination; `SearchResultsPage` has no text input to edit search query after landing.          |
| Filters                                        | PARTIAL          | Desktop sidebar has price slider, category-specific radio filters, and min rating. Mobile filter drawer only includes the price slider. |
| Sort                                           | PRESENT          | `recommended`, `price-asc`, `price-desc`, `rating-desc` in `SearchResultsPage`.                                                         |
| Map View                                       | NOT PRESENT      | Only coordinate strings in `DESTINATIONS` data.                                                                                         |
| Calendar / Availability                        | PARTIAL          | Native `<input type="date">` on detail/search pages; `SupplierPortalPage` has a static 30-day November 2026 grid.                       |
| Listing Detail: Photos                         | PRESENT          | Gallery with thumbnail switcher on Tour, Hotel, Activity detail pages.                                                                  |
| Listing Detail: Pricing Breakdown              | PRESENT          | Base rate × quantity, taxes/fees shown on detail and checkout pages.                                                                    |
| Listing Detail: Reviews                        | PARTIAL          | Aggregate `rating` and `reviewCount` shown; individual review list/text NOT PRESENT.                                                    |
| Listing Detail: Cancellation Policy            | PRESENT          | Displayed on Tour & Hotel detail pages and Checkout.                                                                                    |
| Booking & Checkout                             | PRESENT          | Full UI flow across all 4 service categories.                                                                                           |
| Payment Methods                                | PRESENT (Mocked) | Fonepay QR, eSewa, Khalti, Card, Pay at Desk in `CheckoutPage`.                                                                         |
| Currency                                       | PARTIAL          | NPR only (`formatNPR` in `src/lib/utils.ts`).                                                                                           |
| Promo Codes                                    | PRESENT          | `GHUMIO2026` and `NAMASTE` apply 10% discount capped at NPR 2,000.                                                                      |
| Trust & Safety: Verification                   | PRESENT (Static) | Verified badges, license numbers, ACAP/TIMS/CAAN/HAN/NTB labels in mock data.                                                           |
| Trust & Safety: Host Profiles                  | NOT PRESENT      | Only provider name/years/license inline card; no clickable host profile page.                                                           |
| Trust & Safety: Reporting / Messaging          | NOT PRESENT      | No report listing or traveler-supplier chat.                                                                                            |
| Wishlist                                       | NOT PRESENT      | Heart button on `TourDetailPage` only shows a toast.                                                                                    |
| Notifications                                  | PARTIAL          | Toast notifications via `sonner`; no notification center/inbox.                                                                         |
| Trip Management                                | PRESENT          | `MyTripsPage` with status tabs, E-voucher modal, and cancellation modal.                                                                |
| Support / Help                                 | PARTIAL          | Static helpline phone number (`+977 1 4412345`) on `BookingSuccessPage`; no help center or ticket form.                                 |
| Localization / Multi-currency / Multi-language | NOT PRESENT      | English UI and NPR currency only.                                                                                                       |

---

## 8. DATA & BACKEND ASSUMPTIONS

- **Mock Data vs. Real API**: 100% static mock data in `src/data/mockData.ts` (`DESTINATIONS`, `ESCAPES_DATA`, `TOURS_DATA`, `HOTELS_DATA`, `BUSES_DATA`, `ACTIVITIES_DATA`, `INITIAL_BOOKINGS`, `SUPPLIER_LISTINGS`, `ADMIN_STATS`) plus React `useState` in `App.tsx`, `SupplierPortalPage.tsx`, and `AdminDashboardPage.tsx`. No `fetch`/API calls.
- **Data Models (`src/types/index.ts`)**: `TourItem`, `HotelItem`, `HotelRoom`, `BusItem`, `BusSeat`, `ActivityItem`, `DestinationCard`, `MoodEscape`, `BookingRecord`, `AppView`. No standalone `User` interface (traveler details are embedded in `BookingRecord.traveler` and component state).
- **Auth Method**: NOT PRESENT (hardcoded default user `"Aarav Sharma"`).
- **Payment Integration**: NOT PRESENT (simulated 1200ms timeout in `CheckoutPage.tsx`).
- **Image Storage**: Local static files in `public/assets/` and external `images.unsplash.com` URLs.

---

## 9. PERFORMANCE & QUALITY SIGNALS

- **Image Optimization**: NOT PRESENT (`<img>` tags without `loading="lazy"`, `srcSet`, or width/height attributes; some assets are unoptimized `.jpg` and `.svg`).
- **Lazy Loading / Code Splitting**: NOT PRESENT (all views statically imported in `src/App.tsx`).
- **Bundle Size (`dist/assets/`)**: `index-OHGt6Ngk.js` = `494K` (~494 KB), `index-CHYpG3GQ.css` = `41K` (~41 KB).
- **List Virtualization**: NOT PRESENT.
- **Tests**: NOT PRESENT (no test runner or `*.test.*`/`*.spec.*` files in `src/`).
- **Lint / Type Setup**: TypeScript `strict: true` (`npx tsc --noEmit` passes with exit code 0). ESLint/Prettier config: NOT PRESENT.

---

## 10. SCREENSHOTS

- **NOT PRESENT**: Not captured due to the task's single-output-file constraint (`Do not modify, create, or delete any project files except one output file: /docs/ux-inventory.md`).

---

## 11. KNOWN GAPS

- **TODOs / FIXMEs**: None found in `src/`.
- **Broken Asset Path**: `src/data/mockData.ts` line 130 references `/assets/places/everest.webp` (lowercase `e`), whereas `public/assets/places/Everest.webp` uses uppercase `E` (case-sensitive failure on Linux/production).
- **Hardcoded / Non-reactive Values**:
  - `HotelDetailPage.tsx` line 34: `const nights = 3;` is hardcoded; changing check-in/check-out dates does not recalculate nights or total price.
  - `HeroSearch.tsx` lines 30, 36, 42, 46: `tourTravelers`, `hotelGuests`, `busPassengers`, and `activityCategory` states are declared but unused in UI or search submission.
  - `SearchResultsPage.tsx`: Mobile filter drawer (`mobileFilterOpen`) only renders the `maxPrice` slider, omitting difficulty, property type, coach class, activity genre, and rating filters available on desktop.
- **Unused Components**: `src/components/home/EscapeMoodSection.tsx` and `src/components/home/TravelStorySection.tsx` exist but are not rendered in `App.tsx`.
- **Dead / Mock-only Controls**:
  - `AdminDashboardPage.tsx` line 296: `"Search operator..."` `<input>` has no `value` or `onChange` handler.
  - `AdminDashboardPage.tsx` line 340: `"Approve Refund"` button only fires a toast without updating list state.
  - `TourDetailPage.tsx` lines 37–43: Share and Save (heart) buttons only fire toasts (no clipboard write or saved state).
  - `SupplierPortalPage.tsx` line 301: `"Edit"` button on listings table only fires a toast.
- **Unused Dependency**: `framer-motion` (`^12.4.7`) is in `package.json` but unused in `src/`.
