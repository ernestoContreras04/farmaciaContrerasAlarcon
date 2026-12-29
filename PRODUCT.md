# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Residents and workers of Argüelles (Madrid centre): families, older neighbours, students and staff of the nearby universities, and patients of the ophthalmology clinic next door. They reach the site mostly on a phone, often in a hurry, to check that a product is in stock, order it and collect it without queuing. Secondary audience: people who want advice on dermocosmetics, supplements or eye care before walking in.

## Product Purpose

Website of Farmacia Contreras Alarcón, a family-run neighbourhood pharmacy (siblings Paula and José María and their team) at C. de Sta. Cruz de Marcenado, 30, 28015 Madrid. The site presents the pharmacy and, above all, lets people browse a catalogue and send an order by WhatsApp to collect in store (Click & Collect). Success: a visitor reaches the catalogue within seconds, builds a basket and sends the WhatsApp order; the pharmacy answers and the person collects.

## Positioning

A trusted, close, expert neighbourhood pharmacy: personal advice (dermopharmacy, supplements and dietotherapy, ophthalmology: "the reference pharmacy of the area"), a wide brand selection, service in several languages, and ordering by WhatsApp with fast pick-up. A large online chain cannot copy the named pharmacists, the street, and the fast hand-over in the neighbourhood.

## Operating Context

- Hours: Mon–Fri 9:00–21:00, Saturday 9:30–14:00.
- Phone (+34) 915 59 78 57. Order WhatsApp: +34 636 363 611. Instagram @farmacontrerasalarcon. Email farmaciacontrerasalarcon@gmail.com.
- Near Argüelles metro and Parque del Oeste.
- Catalogue: ~181 products from `/api/products` (Firebase JSON, with 4-product fallback), fields nombre, descripcion, precio, categoria, marca, imagen (images on jsDelivr). The basket is client-side (localStorage) and checkout is a prefilled WhatsApp message; there is no payment on the site.
- Services listed today: integrated pharmaceutical care, glucose and basic health parameter checks, Click & Collect by WhatsApp, supplements and dietotherapy, dermopharmacy advice, sterile ear piercing, ophthalmic range, multilingual service.
- Brands shown today: Vichy, Superlativa, Pranarōm, Kocostar, NHCO, ISDIN, CeraVe, La Roche-Posay.

## Capabilities and Constraints

- Next.js 16 App Router, React 19, Tailwind CSS v4, TypeScript. This Next.js has breaking changes: read `node_modules/next/dist/docs/` before writing framework code.
- Stay in Spanish. Pharmacy context: health claims need care; no miracle or medical-outcome claims, no invented discounts, prices or stock promises beyond the data.
- Scope decided with the user: redesign of the home (`/`) with header and footer; the catalogue (`/catalogo`) and basket drawer are included for coherence (assumed from the "Click & Collect first" goal; confirm if wrong). Existing behaviour must keep working: filters, search, basket, WhatsApp checkout, API route.
- Unfinished legal pages (`/aviso-legal`, `/privacidad`, `/cookies`, `/accesibilidad`) are linked from the footer but do not exist yet.

## Brand Commitments

Name "Farmacia Contreras Alarcón" and the existing logo (cross with "CA" monogram, `public/logo-farmacia.webp`; original vector in `public/logo-farmacia.svg`) stay. The user gave full freedom over palette, typography and visual language; the current greens and Plus Jakarta Sans are not binding.

## Evidence on Hand

- Five real Google reviews in `src/components/home/Reviews.tsx` (Lucia, Mani, sebas cañadilla gallego, Lidia Lopez Segovia, L), copied verbatim from the Google widget on farmaciacontrerasalarcon.com. The other testimonials on that site are not from Google: do not use them as reviews.
- Two real photos: `public/farmacia-arguelles.jpg` (Paula and José María) and `public/farmacia-en-arguelles.jpg` (shelves).
- Real product photos via the catalogue API and `public/fotosCatalogo/`.
- No rating average, review count, awards, years in business or discounts are on record: do not invent them.

## Product Principles

1. Ordering is the story: from any section the path to the catalogue is one tap.
2. Neighbourhood warmth backed by clinical competence; show real people and real products.
3. Calm precision where health is involved; energy is welcome in the motion and layout, not in medical claims.
4. Mobile first, readable by older eyes, fast on a mid-range phone.
5. Only claim what the data supports.

## Accessibility & Inclusion

WCAG 2.2 AA as the floor: contrast, keyboard and focus, visible focus rings, 44px touch targets on mobile, `prefers-reduced-motion` alternatives for every animation, Spanish `lang`. Older users and multilingual visitors are real audiences.
