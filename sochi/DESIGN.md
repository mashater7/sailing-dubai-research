---
name: VLASOVSAIL — Sochi / Sirius
description: Clear sky blue, real sailing photographs and compact native choices.
colors:
  sea: "#d2e3f3"
  surface: "#e0ebf6"
  surface-deep: "#bdd3eb"
  ink: "#12304c"
  muted: "#405e7d"
  line: "#9db6d1"
  action: "#2354d8"
  action-on: "#f3f7ff"
  action-stroke: "#637ea4"
  action-hover: "#1945bf"
typography:
  headline:
    fontFamily: "Onest, Arial, sans-serif"
    fontSize: "clamp(28px, 3vw, 40px)"
    fontWeight: 500
    lineHeight: 1.15
    letterSpacing: "-0.03em"
  title:
    fontFamily: "Onest, Arial, sans-serif"
    fontSize: "24px"
    fontWeight: 550
    lineHeight: 1.2
  body:
    fontFamily: "Onest, Arial, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.65
rounded:
  card: "16px"
  control: "12px"
spacing:
  section: "56px"
  section-mobile: "40px"
  card-gap: "20px"
  card-body: "18px"
components:
  button-primary:
    backgroundColor: "{colors.action}"
    textColor: "{colors.action-on}"
    rounded: "{rounded.control}"
    padding: "14px 24px"
  button-primary-hover:
    backgroundColor: "{colors.action-hover}"
  button-secondary:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
  catalogue-card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.card}"
  booking-panel:
    backgroundColor: "{colors.surface-deep}"
    rounded: "{rounded.card}"
    padding: "40px"
---

# Design System: VLASOVSAIL — Sochi / Sirius

## Overview

**Creative North Star: "Clear sky, real sailing"**

Clear sky blue, marine ink and cobalt controls frame genuine owned Sochi/Sirius photographs. The shared palette and Onest apply across routes. The homepage leads from an uninterrupted photographic first viewport to three formats, media, a compact fleet and one contextual enquiry. This is an interface revision, not a new logo or invented brand promise.

**Key Characteristics:**

- Edge-to-edge real photography, with one clear hero action.
- 16px cards and12px controls on blue tonal surfaces.
- Compact photo choices, native grids, details and media viewer.

Ground truth: assets/experience.css, assets/actions.css, assets/mosaic-gallery.css, index.html; build-home-experience.mjs and build-air-hero.mjs in github-publication. PRODUCT.md fixes the Sochi/Sirius scope and forbids invented product claims; source cards govern vessel-specific facts.

## Colors

### Primary

Cobalt action and its light text identify buttons and focus. Hover uses the deeper cobalt token; outlined alternatives use action-stroke or line.

### Neutral

Sea is the shared page background; surface holds cards, surface-deep holds booking panels/footer, ink is body text and muted is supporting text. Thin lines separate FAQ and navigation surfaces. Photo overlays use marine ink with alpha for captions/video markers and a darker top gradient for header legibility; they are not new palette primitives.

**The Shared Blue Rule.** Keep the final shared body tokens consistent across routes; the old green palette is not the current system.

## Typography

Local Onest with Arial/sans-serif fallback. Body inherits (16px /400 /1.65); section headings use headline, mobile (29px). Catalogue names use title, mobile (21px), narrow (19px). Programme titles are (22px /550), becoming compact (15px), narrow (14px). Button labels are (15px /550 /1.3). There is no hero display headline: the h1 is visually hidden VLASOVSAIL, with the brand visible in the header.

## Layout

Desktop hero is edge-to-edge (100svh), without an inner frame. Its real aerial1024px square frame is rotated90deg in CSS for a wide composition. Mobile swaps to the real upright768px frame through picture, with height min(100svh,225vw); a short-landscape override exists. One “Выбрать формат” action sits on water; Telegram is absent from hero. Header “Связаться” links to contacts.

Three photographic format choices remain side-by-side, including mobile. The15 mixed media tiles contain6 videos, use a native six-column desktop grid with selected double-width tiles and three mobile columns; no visible “Фото и видео” heading. Fleet shows4 cards plus native details containing4 more:7 source boat records and1 jetski, not a claim of7 independently proven vessels. Grandezza/Adel ambiguity remains explicit.

One homepage form selects group sailing or fishing and updates the enquiry context. Rental follows the specific vessel page. No how-booking, duplicate booking section or Yandex iframe. Content container is (1180px max); mobile grids use two catalogue columns. Source-specific data and manual Telegram handoff remain intact.

## Elevation & Depth

Card depth is restrained: a light ambient shadow and a tonal hover surface. Expanded mobile navigation has a stronger shadow. Hero CTA has a small photo-surface shadow; the existing native modal retains its backdrop. These are contextual roles, not a universal raised-panel treatment.

## Shapes

Cards, programme images and booking panels use card radius; buttons, fields and disclosure controls use control radius. Hero stays unframed with square viewport edges. Media tiles use card radius on desktop, control radius on mobile; video markers use their smaller component corner.

## Components

**Buttons:** native single-label controls, one shape and no duplicated visual label. Hover deepens cobalt; press briefly scales; focus is visible. Disabled form buttons remain subdued. Reduced motion removes transitions. Arrow Fill controls are retired.

**Catalogue cards:** [21st Place Card7734](https://21st.dev/ravikatiyar162/card-22/default) informed photo → content → price/action hierarchy. Adapted to native HTML, with actual vessel data; no sample ratings, badges, tilt or nested carousel. The whole card is a link. Price units remain adjacent to amounts.

**Media tiles:** [21st Masonry Lightbox26223](https://21st.dev/ayushmxxn/masonry-lightbox/default) informed tile/hover/caption behavior. Existing native dialog continues; no React/Framer installation or reference images imported.

**Hero sources:** desktop assets/22a2140eeff331dc.jpg (1024 square), mobile assets/494a560d16d7cde1.jpg (768 square). Layout may enlarge them. These sources are not4K; CSS rotation or enlargement adds no photographic detail. No high-resolution claim is made. The source audit in research_notes/Сайт Сочи 2026-12-06 полноэкранный/media-audit.json records the limits. Crop and CTA coordinates are composition details, not system tokens.

## Do's and Don'ts

### Do:

- **Do** preserve source-specific photographs, prices, units and capacity distinctions.
- **Do** use the shared blue tokens across routes.
- **Do** keep one visible label per native button and visible keyboard focus.

### Don't:

- **Don't** add a headline, lettering or a Telegram action to the hero.
- **Don't** imply seven catalogue records prove seven distinct boats; Grandezza/Adel may be aliases.
- **Don't** mix Dubai media, capacities or tariffs into Sochi.
- **Don't** promise high-resolution originals or use AI expansion to hide source limits.
