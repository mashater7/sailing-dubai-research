---
name: VLASOVSAIL — Sochi / Sirius
description: Immersive real sea photography, photo-led programme entrances and native vessel galleries.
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
    fontSize: "29px"
    fontWeight: 500
    lineHeight: 1.15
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
  card-gap: "32px"
  card-body: "26px 28px 28px"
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
  programme-card:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.action-on}"
    rounded: "{rounded.card}"
  booking-panel:
    backgroundColor: "{colors.surface-deep}"
    rounded: "{rounded.card}"
    padding: "40px"
---

# Design System: VLASOVSAIL — Sochi / Sirius

## Overview

**Creative North Star: "Clear sky, real sailing"**

Clear sky blue, marine ink and cobalt controls support genuine owned Sochi/Sirius photographs. The shared palette and Onest apply across routes. The homepage opens on a full-screen sea photograph with a brief heading and geography, followed by three photo-led programme entrances, a mixed media wall, a horizontal vessel gallery and sourced reviews. Contextual enquiries belong to the programme and vessel pages. This is an interface revision, not a logo redesign or invented brand promise.

**Key Characteristics:**

- Full-screen owned sea photography with concise type over free water.
- 16px cards and 12px controls on blue tonal surfaces.
- Three whole-card programme links, a free media wall and large native vessel galleries.
- Once-only marketing entrances, short control feedback and instant keyboard/reduced-motion behavior.

Ground truth: assets/experience.css, assets/collections.css, assets/actions.css, assets/mosaic-gallery.css, assets/fleet-gallery.mjs, assets/interface-motion.mjs, assets/interface-motion.css and index.html; build-home-experience.mjs, build-mixed-gallery.mjs, build-reviews.mjs and build-air-hero.mjs in github-publication. collections.css owns the current programme, vessel-gallery and review refinements over the shared base. PRODUCT.md fixes the Sochi/Sirius scope; source cards govern vessel-specific facts.

## Colors

### Primary

Cobalt action and its light text identify buttons and focus. Hover uses the deeper cobalt token; outlined alternatives use action-stroke or line.

### Neutral

Sea is the shared page background; surface holds vessel cards, surface-deep holds product-page booking panels/footer, ink is body text and muted is supporting text. Programme cards use ink as their navy body with light text. Thin lines separate FAQ and navigation surfaces. Photo counts and play icons use marine ink with alpha; the media wall has no text overlays. On the homepage, light header and hero copy overlay the photograph. Directional dark gradients support contrast over water; mobile navigation opens on a blue surface.

**The Shared Blue Rule.** Keep the final shared body tokens consistent across routes; the old green palette is not the current system.

## Typography

Local Onest with Arial/sans-serif fallback. The visible two-line h1 is «Прогулки на яхтах» using display; mobile scales with viewport height (30–38px, narrow maximum 36px), with slightly tighter leading (1.04) and tracking (-0.025em). Only geography follows. Body inherits (16px /400 /1.65); section headings use headline, mobile (29px). Catalogue names use title, tablet/mobile (26px). Programme titles use (29px /500 /1.16); mobile's lead card uses (27px) and the two lower cards (23px), narrowing to (24px/21px). Button labels use (15px /550 /1.3). Brand VLASOVSAIL remains in the header.

## Layout

The homepage hero fills the width and first viewport (100svh), with an edge-to-edge photograph using cover in its original orientation. Wide-screen copy overlays free water toward the upper left; phone copy sits toward the bottom. Header navigation overlays the photograph; “Связаться” links to contacts. There is no hero CTA or introductory paragraph. Responsive source selection and subject-safe crops preserve the principal vessel; incidental crop coordinates are implementation details, not system tokens.

Three photo-led programme cards pair a large photograph with a navy content area, title, concise description, duration/payment basis and published rate where applicable. Each entire card is one native link to progulki/, rybalka/ or arenda/; there is no internal choose action or form jump. Wide screens have three columns; mobile uses a full-width lead card with photo/text side by side, then two lower cards with photo above text. Source-specific object-position preserves faces in the image windows. These navy cards remain visually distinct from the media wall.

The media wall uses CSS columns: five on desktop, four below 1100px and three on phones. Its 15 tiles contain nine square photos and six videos at native proportions: five 9:16 videos and the photoshoot at 540:676 (approximately 4:5). Visible headings, captions, duration badges and item numbers are absent; a small play icon identifies video. Accessible names, video playback and the native viewer remain.

The homepage fleet is one native horizontal rail with all eight cards: seven source boat records and one jetski, not a claim of seven independently proven vessels. Desktop shows two large slots with a 32px gap; phones use 86%-width cards with a 12px gap and a next-card peek. Each card has a photo window at 1161:957, an independent source-specific photo array, arrows/count/fullscreen controls, then a stable metadata link. The outer rail owns horizontal swiping; internal photos change through their controls. There is no 4+4 details split. Grandezza/Adel ambiguity remains explicit.

The generic homepage enquiry and how-booking section are removed. Programme and vessel pages retain contextual forms and manual Telegram handoff. Reviews have three short sourced quotes, authors, dates and individual links; 5.0 / 307 ratings is the 2026-12-06 snapshot. Public summaries and the Yandex iframe are absent. The content container is (1180px max), with 16px side gutters on mobile.

## Elevation & Depth

Cards use tonal separation rather than a resting shadow: navy programme bodies and light vessel bodies. Expanded mobile navigation retains a contextual shadow. Hero copy has no raised panel or text shadow; the existing native modal retains its backdrop.

## Shapes

Cards and booking panels use card radius; native buttons and fields use control radius. Mobile programme/vessel cards use 14px. The hero fills the viewport without an inset frame or rounded corners. Media wall tiles use 12px on desktop and 10px on mobile; play icons use 8px/7px. Vessel photo tools use 12px corners and 44px controls; mobile outer-rail arrow buttons are 40×44px.

## Components

**Buttons:** native single-label controls, one shape and no duplicated visual label. Hover deepens cobalt; direct press takes 100ms, and repeated controls remain under 300ms. Focus is visible. Disabled form buttons remain subdued. Keyboard and reduced motion are immediate. Arrow Fill controls are retired.

**Programme entrances:** large photographs sit above navy content bodies, except the full-width mobile lead card which places photo/text side by side. Concise descriptions, duration/payment basis and rates accompany the title. Each whole card links directly to its programme section with visible hover and focus; there is no nested choose control.

**Vessel galleries:** the previously retrieved [21st Place Card 7734](https://21st.dev/ravikatiyar162/card-22/default) informed the initial photo → content → price hierarchy. The current large card/rail arrangement adapts the read-only [Barnhouse house gallery](https://zavidovobarn.ru/#houses) in native HTML/CSS/JS. Each source-specific photo links to the native viewer; arrows move a translated photo strip and update its count without changing the metadata. Fullscreen opens the current photo. Only the metadata body links to the vessel page. Photo and outer-rail controls are separate, clamped at their ends and instant for keyboard/reduced motion. Price units remain adjacent to amounts. All eight cards remain in the rail; there is no disclosure split.

**Media tiles:** the previously retrieved [21st Masonry Lightbox 26223](https://21st.dev/ayushmxxn/masonry-lightbox/default) informed the initial tile/hover/focus treatment. The current native CSS-column wall retains the existing dialog; no React/Framer installation or reference images are imported. [Design Spells / Figma Community](https://designspells.com/spells/unique-hover-animations-for-different-content-types-on-figma-community) informed content-specific feedback: photo tiles zoom slightly, while video tiles move/recolor only their play icon. Captions, duration badges and item numbers are absent from the wall. These are adaptations, not cloned reference code or reference timing claims. No new 21st component was fetched for this revision.

**Motion:** the main hero uses native CSS @keyframes from first paint, without waiting for the JavaScript module graph. initMotion must never replay this entrance. Hero lines enter once at (620ms), with (75ms) stagger and a small upward translation; geography uses (550ms). Photo appearance is opacity-only (650ms), with no animated scale, rotation or crop. Programme cards reveal once on intersection (400ms /55ms stagger). Vessel photo strips transition at (240ms) and settle instantly when keyboard/reduced-motion input interrupts. Outer rail arrows use native scrolling, with keyboard arrows operating only when the rail itself is focused. Pointer modal close is short (160ms) and interruptible; Escape preserves native close, focus return and media cleanup. Without JavaScript the CSS entrance completes automatically and source-photo links remain available. Keyboard and reduced-motion interactions are immediate; there is no scroll hijacking or timer-driven scroll.

**Reviews:** three verified Yandex excerpts total 17 quoted words. Each keeps its author, date, five-star rating and individual original-review link. The aggregate 5.0 / 307 ratings belongs to the checked 2026-12-06 snapshot. Public review summaries are removed; their source-audit fields remain. This is sourced social proof, not demo data or a live API counter.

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
