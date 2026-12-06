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
  display:
    fontFamily: "Onest, Arial, sans-serif"
    fontSize: "clamp(46px, 5.4vw, 86px)"
    fontWeight: 450
    lineHeight: 1.02
    letterSpacing: "-0.035em"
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

Clear sky blue, marine ink and cobalt controls support genuine owned Sochi/Sirius photographs. The shared palette and Onest apply across routes. The homepage first explains the offer beside a complete upright photo, then distinguishes three service choices from the media gallery, a compact fleet and one contextual enquiry. This is an interface revision, not a logo redesign or invented brand promise.

**Key Characteristics:**

- Clear offer text beside a complete photograph; copy precedes the photo on phones.
- 16px cards and 12px controls on blue tonal surfaces.
- Descriptive service panels, a free media mosaic and native fleet disclosure.
- Once-only marketing entrances, short control feedback and instant keyboard/reduced-motion behavior.

Ground truth: assets/experience.css, assets/actions.css, assets/mosaic-gallery.css, assets/interface-motion.mjs, assets/interface-motion.css, index.html; build-home-experience.mjs and build-air-hero.mjs in github-publication. PRODUCT.md fixes the Sochi/Sirius scope and forbids invented product claims; source cards govern vessel-specific facts.

## Colors

### Primary

Cobalt action and its light text identify buttons and focus. Hover uses the deeper cobalt token; outlined alternatives use action-stroke or line.

### Neutral

Sea is the shared page background; surface holds cards, surface-deep holds booking panels/footer, ink is body text and muted is supporting text. Thin lines separate FAQ and navigation surfaces. Media overlays use marine ink with alpha for captions and video markers; they are not new palette primitives. Header and hero copy sit on the blue page surface.

**The Shared Blue Rule.** Keep the final shared body tokens consistent across routes; the old green palette is not the current system.

## Typography

Local Onest with Arial/sans-serif fallback. The visible two-line h1 is «Прогулки на яхтах» using display; mobile (48px), narrow (42px), with the same tracking. Geography and one explanatory sentence follow. Body inherits (16px /400 /1.65); section headings use headline, mobile (29px). Catalogue names use title, mobile (21px), narrow (19px). Service titles are (20px /550), mobile (19px), narrow (18px). Button labels are (15px /550 /1.3). Brand VLASOVSAIL remains in the header.

## Layout

Desktop hero is a full-width split composition: explanatory copy and one “Выбрать формат” CTA on the left, the complete upright photograph on the right. The image uses contain, with no geometry transform. Its square column and hero height adapt to available viewport size; exact offsets are not system tokens. On phones copy appears above the complete square photo. Header “Связаться” links to contacts.

Three bordered service panels pair intrinsic-ratio, contained thumbnails with a title, description, duration/payment basis, published rate where applicable and a distinct CTA. They are three columns on wide screens and stacked panels on tablet/mobile. Photos retain faces and original proportions; these panels are not gallery tiles.

The 15 mixed media tiles contain 6 videos, using a six-column desktop grid with selected double-width tiles and three mobile columns; no visible “Фото и видео” heading. Fleet shows 4 cards plus native details containing 4 more: 7 source boat records and 1 jetski, not a claim of 7 independently proven vessels. Grandezza/Adel ambiguity remains explicit.

One homepage form selects group sailing or fishing and updates the enquiry context. Rental follows the specific vessel page. No how-booking, duplicate booking section or Yandex iframe. Content container is (1180px max); mobile grids use two catalogue columns. Source-specific data and manual Telegram handoff remain intact.

## Elevation & Depth

Card depth is restrained: a light ambient shadow and a tonal hover surface. Expanded mobile navigation has a stronger shadow. Hero copy and CTA have no photo-surface shadow; the existing native modal retains its backdrop. These are contextual roles, not a universal raised-panel treatment.

## Shapes

Cards and booking panels use card radius; service thumbnails, buttons, fields and disclosure controls use control radius. The hero photograph stays square and whole, without an inset rounded frame. Media tiles use card radius on desktop, control radius on mobile; video markers use their smaller component corner.

## Components

**Buttons:** native single-label controls, one shape and no duplicated visual label. Hover deepens cobalt; direct press takes 100ms, and repeated controls remain under 300ms. Focus is visible. Disabled form buttons remain subdued. Keyboard and reduced motion are immediate. Arrow Fill controls are retired.

**Service panels:** real contained thumbnails are paired with complete descriptions, duration/payment basis and an explicit action. The whole panel is one link; the CTA is a visual span, not a nested interactive button.

**Catalogue cards:** [21st Place Card 7734](https://21st.dev/ravikatiyar162/card-22/default) informed photo → content → price/action hierarchy. Adapted to native HTML, with actual vessel data; no sample ratings, badges, tilt or nested carousel. The whole card is a link. Price units remain adjacent to amounts.

**Media tiles:** [21st Masonry Lightbox 26223](https://21st.dev/ayushmxxn/masonry-lightbox/default) informed tile/hover/caption behavior. Existing native dialog continues; no React/Framer installation or reference images imported.

**Motion:** actual hero lines enter once at (620ms), with (75ms) stagger and a small upward translation; supporting copy/actions use (550ms). Photo appearance is opacity-only (650ms), with no animated scale, rotation or crop. Service panels reveal once on intersection (400ms /55ms stagger). Native catalogue disclosure may reveal its grid briefly (220ms). Pointer modal close is short (160ms) and interruptible; Escape preserves native close, focus return and media cleanup. Default/no-JavaScript content is visible. Native anchor scrolling is smooth only under no-preference; keyboard and reduced-motion scrolling stay immediate, with no scroll hijacking or timer-driven scroll.

**Hero sources:** desktop assets/22a2140eeff331dc.jpg (1024 square), mobile assets/494a560d16d7cde1.jpg (768 square), both upright and fully contained. They are not 4K; no high-resolution claim is made. Source limits remain in research_notes/Сайт Сочи 2026-12-06 полноэкранный/media-audit.json. Resolution details are technical documentation, not UI copy.

## Do's and Don'ts

### Do:

- **Do** preserve source-specific photographs, prices, units and capacity distinctions.
- **Do** use the shared blue tokens across routes.
- **Do** keep one visible label per native button and visible keyboard focus.

### Don't:

- **Don't** rotate or crop the hero photograph, cover the vessel with controls or add a duplicate Telegram hero action.
- **Don't** imply seven catalogue records prove seven distinct boats; Grandezza/Adel may be aliases.
- **Don't** mix Dubai media, capacities or tariffs into Sochi.
- **Don't** promise high-resolution originals or use AI expansion to hide source limits.
