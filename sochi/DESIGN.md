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

Clear sky blue, marine ink and cobalt controls support genuine owned Sochi/Sirius photographs. The shared palette and Onest apply across routes. The homepage opens on a full-screen sea photograph with a brief heading and geography, then offers three programme entrances, a media gallery, a compact fleet and one contextual enquiry. This is an interface revision, not a logo redesign or invented brand promise.

**Key Characteristics:**

- Full-screen owned sea photography with concise type over free water.
- 16px cards and 12px controls on blue tonal surfaces.
- Three whole-card programme links, a free media mosaic and native fleet disclosure.
- Once-only marketing entrances, short control feedback and instant keyboard/reduced-motion behavior.

Ground truth: assets/experience.css, assets/actions.css, assets/mosaic-gallery.css, assets/interface-motion.mjs, assets/interface-motion.css, index.html; build-home-experience.mjs and build-air-hero.mjs in github-publication. PRODUCT.md fixes the Sochi/Sirius scope and forbids invented product claims; source cards govern vessel-specific facts.

## Colors

### Primary

Cobalt action and its light text identify buttons and focus. Hover uses the deeper cobalt token; outlined alternatives use action-stroke or line.

### Neutral

Sea is the shared page background; surface holds cards, surface-deep holds booking panels/footer, ink is body text and muted is supporting text. Thin lines separate FAQ and navigation surfaces. Media overlays use marine ink with alpha for captions and video markers; they are not new palette primitives. On the homepage, light header and hero copy overlay the photograph. Directional dark gradients support contrast over water; mobile navigation opens on a blue surface.

**The Shared Blue Rule.** Keep the final shared body tokens consistent across routes; the old green palette is not the current system.

## Typography

Local Onest with Arial/sans-serif fallback. The visible two-line h1 is «Прогулки на яхтах» using display; mobile scales with viewport height (30–38px, narrow maximum 36px), with slightly tighter leading (1.04) and tracking (-0.025em). Only geography follows. Body inherits (16px /400 /1.65); section headings use headline, mobile (29px). Catalogue names use title, mobile (21px), narrow (19px). Service titles are (20px /550), mobile (19px), narrow (18px). Button labels are (15px /550 /1.3). Brand VLASOVSAIL remains in the header.

## Layout

The homepage hero fills the width and first viewport (100svh), with an edge-to-edge photograph using cover in its original orientation. Wide-screen copy overlays free water toward the upper left; phone copy sits toward the bottom. Header navigation overlays the photograph; “Связаться” links to contacts. There is no hero CTA or introductory paragraph. Responsive source selection and subject-safe crops preserve the principal vessel; incidental crop coordinates are implementation details, not system tokens.

Three bordered programme cards pair intrinsic-ratio thumbnails with a title, description, duration/payment basis and published rate where applicable. Each entire card is one native link to progulki/, rybalka/ or arenda/; there is no internal choose action or form jump. The grid has three columns on wide screens and stacks on phones. Thumbnails retain faces and original proportions; these programme entrances remain visually distinct from gallery tiles.

The 15 mixed media tiles contain 6 videos, using a six-column desktop grid with selected double-width tiles and three mobile columns; no visible “Фото и видео” heading. Fleet shows 4 cards plus native details containing 4 more: 7 source boat records and 1 jetski, not a claim of 7 independently proven vessels. Grandezza/Adel ambiguity remains explicit.

One homepage form selects group sailing or fishing and updates the enquiry context. Rental follows the specific vessel page. No how-booking, duplicate booking section or Yandex iframe. Content container is (1180px max); mobile grids use two catalogue columns. Source-specific data and manual Telegram handoff remain intact.

## Elevation & Depth

Card depth is restrained: a light ambient shadow and a tonal hover surface. Expanded mobile navigation has a stronger shadow. Hero copy has no raised panel or text shadow; the existing native modal retains its backdrop. These are contextual roles, not a universal raised-panel treatment.

## Shapes

Cards and booking panels use card radius; service thumbnails, buttons, fields and disclosure controls use control radius. The hero photograph fills the viewport without an inset frame or rounded corners. Media tiles use card radius on desktop, control radius on mobile; video markers use their smaller component corner.

## Components

**Buttons:** native single-label controls, one shape and no duplicated visual label. Hover deepens cobalt; direct press takes 100ms, and repeated controls remain under 300ms. Focus is visible. Disabled form buttons remain subdued. Keyboard and reduced motion are immediate. Arrow Fill controls are retired.

**Programme entrances:** complete descriptions, duration/payment basis and rates accompany real thumbnails. Each whole card is a native link to its programme section, with visible hover and focus. No nested button or action label is rendered.

**Catalogue cards:** [21st Place Card 7734](https://21st.dev/ravikatiyar162/card-22/default) informed photo → content → price/action hierarchy. Adapted to native HTML, with actual vessel data; no sample ratings, badges, tilt or nested carousel. The whole card is a link. Price units remain adjacent to amounts.

**Media tiles:** [21st Masonry Lightbox 26223](https://21st.dev/ayushmxxn/masonry-lightbox/default) informed tile/hover/caption behavior. Existing native dialog continues; no React/Framer installation or reference images imported. [Design Spells / Figma Community](https://designspells.com/spells/unique-hover-animations-for-different-content-types-on-figma-community) informed content-specific feedback: photo tiles zoom slightly, while video tiles move/recolor their badge without zooming the video. These are native adaptations, not cloned reference code or reference timing claims.

**Motion:** the main hero uses native CSS @keyframes from first paint, without waiting for the JavaScript module graph. initMotion must never replay this entrance. Actual hero lines enter once at (620ms), with (75ms) stagger and a small upward translation; geography uses (550ms). Photo appearance is opacity-only (650ms), with no animated scale, rotation or crop. Programme cards reveal once on intersection (400ms /55ms stagger). Native catalogue disclosure may reveal its grid briefly (220ms). Pointer modal close is short (160ms) and interruptible; Escape preserves native close, focus return and media cleanup. Without JavaScript the same CSS entrance completes automatically; disabling motion leaves the base content visible. Programme cards, native disclosure and dialogs retain the progressive WAAPI layer. Native anchor scrolling is smooth only under no-preference; keyboard and reduced-motion scrolling stay immediate, with no scroll hijacking or timer-driven scroll.

**Hero sources:** desktop assets/20fb8857bc564bfb.jpg (959 square), from the own group programme, with sails not raised; its exact vessel identity is unproven. Mobile assets/d8ce2ef145868bca.jpg (640 square) shows two yachts; the right-hand sailboat is the principal mobile subject and has raised sails. Both retain native orientation and fill the viewport using cover, including enlargement beyond native size. They are not 4K; no high-resolution claim is made. Source limits remain in research_notes/Сайт Сочи 2026-12-06 полноэкранный/media-audit.json. Resolution details are technical documentation, not UI copy.

## Do's and Don'ts

### Do:

- **Do** preserve source-specific photographs, prices, units and capacity distinctions.
- **Do** use the shared blue tokens across routes.
- **Do** keep one visible label per native button and visible keyboard focus.

### Don't:

- **Don't** rotate the source photograph, lose the principal vessel in responsive crops or add hero controls over the scene.
- **Don't** imply seven catalogue records prove seven distinct boats; Grandezza/Adel may be aliases.
- **Don't** mix Dubai media, capacities or tariffs into Sochi.
- **Don't** promise high-resolution originals or use AI expansion to hide source limits.
