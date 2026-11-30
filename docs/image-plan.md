# Ghumio — Photography & Media Asset Plan

> **Purpose**: Every visual slot currently using the neutral branded placeholder (`/assets/placeholders/ghumio-placeholder.svg`) or temporary local assets must be replaced with licensed, compressed real photography (WebP/AVIF + fallback JPEG) before production launch. Do **not** hotlink external stock URLs.

---

## 1. Existing Real Photos vs. Neutral Placeholder Slots

- **Already have real local photos (8 slots)**: `pokhara.jpg`, `upper_mustang.jpg`, `ilam.jpg`, `rara.jpg`, `mardi.jpg`, `bandipur.jpg`, `annapurna.jpg`, `Everest.webp` (in `public/assets/places/`). Keep for matching destinations/hero tours after license verification in [image-credits.md](file:///home/anish/ghumio/docs/image-credits.md).
- **Neutral branded placeholder active (`/assets/placeholders/ghumio-placeholder.svg`)**: Applied across all slots previously pointing to flat cartoon vector `.svg` illustrations or hotlinked Unsplash URLs (Kathmandu/Chitwan destinations, Hotels & Rooms, Bus fleet, Activities, and secondary gallery thumbnails).

---

## 2. Complete Image Slot Inventory

| Slot Group | ID / Location | Subject Required | Aspect Ratio | Target Export Size (WebP) | Current Asset State |
| :--- | :--- | :--- | :---: | :---: | :--- |
| **Brand Logo** | `Header.tsx`, `Footer.tsx`, `index.html` | Icon-only transparent SVG mark ("G" emblem) + raster fallback | `1:1` | `128×128` / SVG | Uses `ghumio.jpg` (contains duplicate wordmark) |
| **Destinations** | `dest-pokhara` | Fewa Lake wooden boats + Machhapuchhre reflection | `16:10` | `1600×1000` | Real photo (`pokhara.jpg`) |
| **Destinations** | `dest-mustang` | Lo Manthang walled city & arid canyon cliffs | `4:5` | `1200×1500` | Real photo (`upper_mustang.jpg`) |
| **Destinations** | `dest-ilam` | Kanyam terraced tea gardens at sunrise | `4:3` | `1200×900` | Real photo (`ilam.jpg`) |
| **Destinations** | `dest-rara` | Rara Lake pine shoreline & alpine reflection | `4:3` | `1200×900` | Real photo (`rara.jpg`) |
| **Destinations** | `dest-mardi` | Mardi Himal High Camp ridge above clouds | `4:3` | `1200×900` | Real photo (`mardi.jpg`) |
| **Destinations** | `dest-bandipur` | Bandipur cobblestone Newari bazaar street | `21:9` | `1800×770` | Real photo (`bandipur.jpg`) |
| **Destinations** | `dest-annapurna` | Annapurna range golden hour panorama | `16:10` | `1600×1000` | Real photo (`annapurna.jpg`) |
| **Destinations** | `dest-kathmandu` | Boudhanath Stupa / Patan Durbar Square | `16:10` | `1400×875` | Neutral placeholder (`ghumio-placeholder.svg`) |
| **Destinations** | `dest-everest` | Everest / Kala Patthar / Tengboche view | `16:10` | `1400×875` | Real photo (`Everest.webp`) |
| **Destinations** | `dest-chitwan` | Rapti River dugout canoe & Chitwan grasslands | `16:10` | `1400×875` | Neutral placeholder (`ghumio-placeholder.svg`) |
| **Tours (4 × 3)** | `tour-annapurna-circuit` (gallery ×3) | Thorong La pass trekkers, prayer flags, Manang valley | `16:10` | `1600×1000` | Hero: `annapurna.jpg`; gallery 2–3: placeholder |
| **Tours (4 × 3)** | `tour-ebc-heli` (gallery ×3) | Namche Bazaar, Kala Patthar sunrise, Khumbu valley | `16:10` | `1600×1000` | Hero: `Everest.webp`; gallery 2–3: placeholder |
| **Tours (4 × 3)** | `tour-mardi-himal` (gallery ×3) | Mardi ridge trail, Forest Camp, Machhapuchhre closeup | `16:10` | `1600×1000` | Hero: `mardi.jpg`; gallery 2–3: placeholder |
| **Tours (4 × 3)** | `tour-ktm-heritage` (gallery ×3) | Bhaktapur Nyatapola, Patan courtyard, Newari feast | `16:10` | `1600×1000` | Neutral placeholder (×3) |
| **Hotels (10)** | `hotel-pavilions-pokhara` + rooms | Tented eco-villas, infinity pool overlooking Fewa Lake | `16:10` | `1400×875` (hero) / `900×600` (room) | Neutral placeholder (no hotlinks) |
| **Hotels (10)** | `hotel-dwarikas-kathmandu` + rooms | Carved Newari terracotta courtyard & heritage suites | `16:10` | `1400×875` / `900×600` | Neutral placeholder |
| **Hotels (10)** | `hotel-barahi-chitwan` + rooms | Rapti riverbank thatched cottages & sunset deck | `16:10` | `1400×875` / `900×600` | Neutral placeholder |
| **Hotels (10)** | `hotel-fish-tail-lodge`, `hotel-temple-tree`, `hotel-baber-mahal`, `hotel-club-himalaya`, `hotel-bandipur-old-inn`, `hotel-tiger-mountain`, `hotel-yak-yeti` | Verified property exterior, dining/view, and interior room shots | `16:10` | `1400×875` / `900×600` | Neutral placeholder |
| **Buses (5)** | `bus-ktm-pkr-sofa-jagadamba`, `bus-pkr-ktm-sofa-baba`, `bus-ktm-pkr-deluxe-mountain`, `bus-ktm-chitwan-greenline`, `bus-pkr-chitwan-safari` | Coach exterior at tourist stand + 2×1 VIP sofa interior | `16:10` | `1200×750` | Neutral placeholder (`BusItem.images`) |
| **Activities (4)** | `act-paragliding-pokhara`, `act-bungee-kusma`, `act-trishuli-rafting`, `act-everest-flight` | Action shots: Sarangkot takeoff, Kusma bridge, Trishuli rapids, mountain flight window | `4:3` & `16:10` | `1200×900` | Neutral placeholder |
| **Editorial Story** | `TravelStorySection.tsx` (currently unrendered) | Sherpa guide & trekker along tea-house trail | `4:3` | `1200×900` | Neutral placeholder |
