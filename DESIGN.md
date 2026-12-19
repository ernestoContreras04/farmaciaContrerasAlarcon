---
name: Farmacia Contreras Alarcón
description: The neighbourhood pharmacy as its own medicine box; ordering is packing a blister.
colors:
  carton: "#0b5d37"
  carton-deep: "#073f26"
  mint: "#cfe8d9"
  board: "#f4f7f4"
  board-2: "#e5ebe6"
  ink: "#10231a"
  ink-soft: "#3b5246"
  foil: "#cdd3d8"
  foil-hi: "#f1f3f5"
  foil-lo: "#8c959d"
  signal: "#ff7b2e"
  signal-hi: "#ff9a5c"
  alert: "#a8231b"
  white: "#ffffff"
typography:
  display:
    fontFamily: "Archivo, Arial Narrow, sans-serif"
    fontSize: "clamp(3rem, 11vw, 6rem)"
    fontWeight: 800
    lineHeight: 0.95
    letterSpacing: "-0.01em"
    fontVariation: "'wdth' 68"
  headline:
    fontFamily: "Archivo, Arial Narrow, sans-serif"
    fontSize: "clamp(2.75rem, 7vw, 5.5rem)"
    fontWeight: 800
    lineHeight: 0.95
    letterSpacing: "-0.01em"
    fontVariation: "'wdth' 68"
  title:
    fontFamily: "Archivo, Arial Narrow, sans-serif"
    fontSize: "1.75rem"
    fontWeight: 800
    lineHeight: 0.95
    letterSpacing: "-0.01em"
    fontVariation: "'wdth' 68"
  body:
    fontFamily: "Atkinson Hyperlegible Next, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.6
    fontFeature: "lnum"
  label:
    fontFamily: "Archivo, Arial Narrow, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 800
    letterSpacing: "0.02em"
    fontVariation: "'wdth' 80"
  stamp:
    fontFamily: "Doto, Archivo, sans-serif"
    fontSize: "1.05rem"
    fontWeight: 900
    lineHeight: 1.15
    letterSpacing: "0.06em"
  price:
    fontFamily: "Archivo, Arial Narrow, sans-serif"
    fontSize: "2rem"
    fontWeight: 800
    lineHeight: 1
    fontVariation: "'wdth' 72"
rounded:
  card: "10px"
  stamp: "12px"
  frame: "24px"
  panel: "28px"
  pocket: "30px"
  sheet: "32px"
  pill: "999px"
spacing:
  gutter: "16px"
  gutter-md: "32px"
  section: "80px"
  section-md: "112px"
  container: "90rem"
components:
  button-signal:
    backgroundColor: "{colors.signal}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "0.75rem 1.5rem"
    height: "3rem"
  button-signal-hover:
    backgroundColor: "{colors.signal-hi}"
    textColor: "{colors.ink}"
  button-signal-sm:
    backgroundColor: "{colors.signal}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "0.5rem 1.1rem"
    height: "2.75rem"
  button-quiet:
    textColor: "{colors.white}"
    rounded: "{rounded.pill}"
    padding: "0.75rem 1.25rem"
    height: "3rem"
  button-quiet-hover:
    backgroundColor: "{colors.white}"
    textColor: "{colors.carton-deep}"
  button-add:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.white}"
    rounded: "{rounded.pill}"
    padding: "0 1rem"
    height: "2.75rem"
  button-add-hover:
    backgroundColor: "{colors.carton}"
    textColor: "{colors.white}"
  chip:
    backgroundColor: "{colors.white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "0.4rem 1rem"
    height: "2.75rem"
  chip-selected:
    backgroundColor: "{colors.carton}"
    textColor: "{colors.white}"
  input-search:
    backgroundColor: "{colors.board}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    height: "3.5rem"
  select:
    backgroundColor: "{colors.white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "0 1rem"
    height: "3rem"
  stamp-lot:
    backgroundColor: "{colors.carton-deep}"
    textColor: "{colors.foil-hi}"
    typography: "{typography.stamp}"
    rounded: "{rounded.stamp}"
    padding: "0.75rem 1rem"
---

# Design System: Farmacia Contreras Alarcón

## Overview

**Creative North Star: "Caja y blíster"**

The site is the pharmacy's own medicine box. Pharmacy-green carton is the ground, drenched edge to edge on the header, hero, about, reviews, brands and footer; white board is the inside of the box where reading happens; brushed aluminium foil is the blister that holds things. Every recurring object is a packaging object: pill pockets (clear PVC domes) hold icons and products, perforation and die-cut lines divide, dot-matrix lot stamps carry hours and counts, and a condensed packaging grotesk sets headings in capitals like printing on the carton.

Ordering is packing: the catalogue is one continuous foil sheet of pockets, adding a product pops its pocket and drops it into the basket box in the header, and the basket drawer is the box opening. One warm signal orange marks the action and nothing else. Energy lives in material and motion; the copy and colour around health stay calm and plain.

Motion is sparse and physical. There is one load moment (the hero sheet slides in and the foil over the hero pocket bursts open), a handful of scroll-driven moments that only run where `animation-timeline: view()` is supported and always rest on a complete static state, and one signature interaction (add-to-box flight). Under reduced motion every element renders in its final state.

**Key Characteristics:**
- Green carton ground, white board for reading, foil for holding; three materials, no generic cards.
- Pill pockets are the universal container: icons, products, empty states, basket lines.
- Condensed uppercase display, hyper-legible body, dot-matrix only for data stamps.
- One orange action colour, always on ink text.
- Soft, physical shadows; pockets are domes, sheets lift off the carton.
- Every animation has a final static state that is fully correct on its own.

## Colors

A drenched pharmacy green with aluminium neutrals and a single warm signal.

### Primary
- **Pharmacy Carton Green** (carton): the ground of the box faces (header, hero, about, reviews, catalogue header), the colour of headings on board, selected chips, link text on board, quantity badges, focus caret. Carries a faint top-left white radial sheen so it reads as printed card.
- **Deep Carton** (carton-deep): the darker inner flap: footer, brands band, mobile menu panel, drawer backdrop (at 70%), the lot stamp plate.

### Secondary
- **Signal Orange** (signal): the action and only the action. Primary buttons, the basket count when it holds items, text selection, the focus ring. Text on it is always ink, never white.
- **Signal Orange Lit** (signal-hi): hover state of the signal button only.

### Tertiary
- **Brushed Foil** (foil), **Foil Highlight** (foil-hi), **Foil Shadow** (foil-lo): the aluminium blister. Foil is rendered as a layered gradient (brushed micro-lines plus a moving highlight that follows the pointer on the hero), never as a flat grey fill. foil-hi is the stamp text colour and the focus ring on carton; foil-lo draws perforations and dashed pocket dividers on foil.

### Neutral
- **Board White** (board): page background and every reading surface inside the box.
- **Board Shade** (board-2): the second leaflet panel and scrollbar track; a fold, not a card.
- **Carton Ink** (ink): body text, headings on board, the add-to-basket button.
- **Soft Ink** (ink-soft): secondary copy, brand and description lines, placeholder text.
- **Mint** (mint): body copy and stamp accents on carton (catalogue lede, "Lote" label, drawer stamp), perforation lines on carton at 40%.
- **White** (white): text on carton, chip and select fills on board.
- **Alert Red** (alert): error border and heading only.

### Named Rules
**The One Signal Rule.** Orange means "do this". It appears on primary actions, the filled basket count, selection and focus, and nowhere decorative.

**The Ink-On-Signal Rule.** Text on signal orange is ink (#10231a). White on orange fails contrast and is never used.

**The Green Is Ground Rule.** Carton green is a surface to drench, not an accent to sprinkle. Sections alternate carton and board; they do not mix green tints as decoration.

## Typography

**Display Font:** Archivo variable, width axis (with Arial Narrow, sans-serif)
**Body Font:** Atkinson Hyperlegible Next (with system-ui, sans-serif)
**Label/Mono Font:** Doto, dot-matrix (with Archivo)

**Character:** A condensed packaging grotesk shouting in capitals on the carton, paired with a face built for low-vision readers for everything a patient must actually read. Doto is the inkjet lot code printed on the box flap.

### Hierarchy
- **Display** (Archivo 800, width 68%, clamp(3rem, 11vw, 6rem), line-height 0.95, uppercase, balanced): page titles; the pharmacy name in the hero pocket, "Catálogo".
- **Headline** (Archivo 800, width 68%, clamp(2.75rem, 7vw, 5.5rem), line-height 0.95, uppercase): section titles, in carton on board and white on carton.
- **Title** (Archivo 800, width 68%, 1.75rem to 3rem, uppercase): service names, station names, footer column heads, empty-state titles; reviewer names and mobile menu links at width 72%.
- **Body** (Atkinson Hyperlegible Next 400, 1.0625rem, line-height 1.6, lining numerals, pretty wrap): all running copy, capped near 34ch to 48ch. Ledes step up to 1.125rem to 1.25rem.
- **Label** (Archivo 800, width 80%, 1.125rem, +0.02em, uppercase): the signal button. Other controls and field labels use the body face at 700.
- **Price** (Archivo 800, width 72%, 2rem, tabular numerals): product price in the catalogue.
- **Stamp** (Doto 900, +0.06em, line-height 1.15, uppercase): data printed on the box: opening hours, the lot plate, product counts, basket unit count, station numerals.

### Named Rules
**The Readable Product Rule.** Product names inside pockets drop the display face: body face, 700, sentence case, normal width. Capitals are for the carton, not for what the patient is choosing.

**The Stamp Is Data Rule.** Doto only sets short factual data (hours, counts, numerals). Never a sentence, a heading, or a label above a heading.

## Layout

A single 90rem container with 16px gutters on mobile and 32px from md. Sections are full-bleed bands of carton or board with 80px vertical padding, 112px from md. Desktop composition uses a 12-column grid where headline and lede split asymmetrically (headline 6 to 7 columns, lede 4 to 5 columns pushed right, aligned to the baseline end). Mobile is single column, primary action full width and in thumb reach.

Recurring structures follow packaging logic rather than card grids: the catalogue is one foil sheet whose cells are separated by dashed die lines (outer perforations clipped away); services are two blister strips, a foil column of pockets with the text beside each; the order steps are three stations on one foil sheet, stepping down 32px each at desktop; the about section is a three-panel leaflet with inset fold creases. The hero places a 1500px-wide blister sheet rotated -14 degrees behind the content as the single dominant diagonal axis.

Touch targets are 44px minimum (2.75rem); primary buttons are 48px.

## Elevation & Depth

Depth is physical and soft: objects lift off the carton with long, low, blurred drop shadows tinted to carton or black, and pockets are domes made of inset highlight plus inset shade. There are no hard offset shadows and no flat UI elevation steps.

### Shadow Vocabulary
- **Pocket dome** (`inset 0 -6px 10px rgb(60 70 78 / 0.22), inset 0 3px 6px rgb(255 255 255 / 0.9), 0 6px 10px -4px rgb(16 35 26 / 0.35)`): every filled pill pocket.
- **Empty pocket** (`inset 0 2px 5px rgb(16 35 26 / 0.3), 0 0 0 1px rgb(16 35 26 / 0.08)`): popped or empty pockets, loading skeletons, empty states.
- **Sheet on carton** (`0 30px 60px -24px rgb(0 0 0 / 0.6)` to `0 40px 80px -30px rgb(0 0 0 / 0.55)`): foil sheets and leaflet panels resting on green.
- **Sheet on board** (`0 24px 50px -28px rgb(16 35 26 / 0.55)`): foil sheets on white.
- **Note** (`0 18px 30px -16px rgb(0 0 0 / 0.55)`): review slips stuck on the carton.
- **Signal lift** (`0 10px 22px -10px rgb(7 63 38 / 0.6)`, hover `0 14px 26px -10px rgb(7 63 38 / 0.65)`): the signal button.

### Named Rules
**The Dome Rule.** A pocket is always a dome: highlight top-left, shade at the bottom, small drop. A circle with a flat fill is not a pocket.

## Shapes

Packaging geometry: generously rounded sheets (32px), pockets as capsules or circles (999px, 50%, or 30px squircles for product pockets), and pills for every control. Small radii (10px, 12px) are reserved for paper slips and the lot stamp plate. Divisions are dashed die lines (2px dashed ink at 15% to 28%, or foil-lo on foil) and dotted perforation rows (1.2px dots on a 9px pitch) at the edge of carton faces and the drawer header. Torn foil petals (clip-path triangles) ring an opened pocket.

## Components

### Buttons
Tactile pill buttons that lift on hover and press in on click.
- **Shape:** full pill (999px).
- **Signal (primary):** signal orange, ink text, display label face, 48px tall, 0.75rem by 1.5rem; trailing one-stroke arrow pictogram. Small variant 44px for the header and toolbars.
- **Hover / Focus:** hover lightens to signal-hi, rises 2px and deepens the shadow (160ms, quart out); active drops 1px and scales to 0.98. Focus is the global 3px signal ring, 3px offset (foil-hi on carton).
- **Quiet (secondary):** 1.5px current-colour outline, body face 700; on carton it fills white with deep-carton text on hover.
- **Add to basket:** ink pill with white text and a plus pictogram, carton on hover; becomes "Añadido" with a check while the pocket is popped.
- **Text links:** body 700 in carton with an underline that draws in from the left on hover (1.5px, 260ms, expo out).

### Chips
- **Style:** white pill, 2px ink border at 20%, body 700, 44px tall.
- **State:** hover borders carton and rises 1px; pressed (aria-pressed) fills carton with white text. Used as brand filters.

### Cards / Containers
There are no generic cards. Containers are materials:
- **Foil sheet:** foil gradient, 32px to 36px radius, 12px to 16px inner padding, sheet shadow; holds pockets or stations.
- **Board panel:** board surface inside foil or on carton, 28px to 40px radius, inner shade when it sits in a popped pocket.
- **Review slip:** board, 10px radius, note shadow, tilted -1.6deg to 1.1deg, dashed rule under its header.
- **Error:** white, 2px alert border, 16px radius.

### Inputs / Fields
- **Search:** board pill on carton, 56px tall, 2px transparent border, leading search pictogram in ink-soft; focus turns the border signal.
- **Select:** white pill on board, 48px tall, 2px ink border at 20%; focus turns the border carton.
- **Labels:** always visible above the field, body 700.

### Navigation
- **Header:** sticky carton bar, 64px (72px from md), logo on a white tab, then the small signal button ("Pedir" on mobile, "Haz tu pedido" from md), the basket box button and the menu button. Nothing else.
- **Basket button:** 44px circle with the box pictogram; count badge is deep carton with mint when empty, signal with ink when filled; the box squashes and recovers (460ms) when the count changes.
- **Mobile menu:** deep-carton panel that wipes down from the header (clip-path, 360ms), links in title face 2xl.
- **Footer:** deep carton, perforation row at the top, hours as a stamp.

### Pill Pocket (signature)
The atomic unit of the system. A clear PVC dome on foil holding one thing: a pictogram (round pocket, carton icon), a product photo (30px squircle, multiply blend), or a tablet (capsule pocket in the hero). Pictograms are one-stroke SVGs on a 24px grid, round caps, 1.75px default stroke, currentColor; in the services strip they draw themselves on scroll.

### Add-to-box flight (signature motion)
Pressing add pops the product's pocket: six foil shards burst out (560ms), the pocket empties, and a ghost of the product image arcs to the basket box in the header (720ms, ease-in-out, scaling to 0.12). The item is added on landing, with a 1s safety timeout and a live-region announcement. With reduced motion the item is added and announced immediately with no flight.

### Basket drawer
The open box: slides in from the right (420ms), two carton lid flaps swing open and vanish (640ms), a stamp line shows units and "Recogida en Argüelles" over a perforation row; each line sits in a small pocket.

## Do's and Don'ts

### Do:
- **Do** drench whole sections in carton (#0b5d37) or board (#f4f7f4) and alternate them; let foil sheets carry the content between.
- **Do** put every icon, product and empty state in a pill pocket with the full dome treatment.
- **Do** keep signal orange (#ff7b2e) for actions only, with ink text on it.
- **Do** set headings in Archivo 800 at width 68%, uppercase, line-height 0.95; set everything a patient reads in Atkinson Hyperlegible Next at 1.0625rem or larger.
- **Do** divide with dashed die lines and perforation rows rather than solid rules or boxed cards.
- **Do** give every animation a correct final static state: load moments sit behind `prefers-reduced-motion: no-preference`, scroll moments behind `@supports (animation-timeline: view())`, and the hero settles itself after 2.6s.
- **Do** keep touch targets at 44px or more and the focus ring visible (3px signal, foil-hi on carton).

### Don't:
- **Don't** use signal orange as decoration, a section tint, or a text colour on board.
- **Don't** put white text on signal orange.
- **Don't** set sentences, headings or small labels above headings in Doto; it is for hours, lots, counts and numerals.
- **Don't** set product names or body copy in the condensed display face.
- **Don't** build equal-height icon-and-text service cards; use pockets on foil strips or sheets.
- **Don't** render foil as a flat grey fill; use the brushed gradient.
- **Don't** add a second load animation; the hero pocket burst is the only one.
