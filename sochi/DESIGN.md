---
name: VLASOVSAIL — Sochi homepage
description: Real sea, light typography and open sections.
colors:
  sea: "#b8d9da"
  ink: "#103e4a"
  action: "#104e60"
  action-on: "#eef2e9"
  action-fill: "#b8d6d0"
typography:
  headline:
    fontFamily: "Onest, Arial, sans-serif"
    fontSize: "clamp(34px, 3.6vw, 52px)"
    fontWeight: 400
    lineHeight: 1.12
    letterSpacing: "-0.035em"
rounded:
  photo: "3px"
  field: "4px"
  pill: "999px"
spacing:
  section: "104px"
  section-mobile: "72px"
  column: "32px"
components:
  button-primary:
    backgroundColor: "{colors.action}"
    textColor: "{colors.action-on}"
    rounded: "{rounded.pill}"
    padding: "14px 62px 14px 24px"
---

# Design System: VLASOVSAIL — Sochi homepage

## Overview

**Creative North Star: "Air and freedom on the real sea"**

Scope: the homepage only (body.air-page). air.css loads after site.css, media-gallery.css, actions.css and interface-motion.css. Product pages retain their existing design. This is a visual refinement, not a new business identity; section order, services, tariffs and enquiry behavior stay intact.

**Key Characteristics:**

- Real owned Sochi/Sirius media.
- Full-width sea scene, light type and open sections.
- Native Arrow Fill actions; visible focus and reduced-motion support.

Sources: assets/air.css, assets/actions.css, assets/direction-scene.mjs, index.html; build-air-hero.mjs and build-sochi-site.mjs in github-publication. No PRODUCT.md was introduced.

## Colors

### Primary

Action and its light text/fill use the frontmatter tokens.

### Neutral

Sea continues between sections; ink colors fields and outline actions. General text still inherits #073e4c from site.css; muted copy uses #315d65. Form bands and footer use darker sea tones.

## Typography

Onest is local; body is (17px / 400 / 1.65), mobile (16px). Section headings use headline; mobile (34px), narrow (30px). Service titles are (28px / 450), mobile (27px). Lora Italic is reserved for the hero line “путешествий”; the other display lines are Onest. Do not turn this scene-specific pairing into a product-page migration.

## Layout

Full-width photo scene; transparent absolute header. Existing content container stays (1280px max). Three open service columns have staggered starts; at (760px) they become one column. Mobile steps use a (32px 1fr) inner grid with the number in normal flow. Menu collapses at (1024px); narrow type adjustment at (360px). Gallery and fleet keep horizontal scrolling.

## Elevation & Depth

Cards and desktop header are flat. Only mobile menu and modal retain their inherited depth.

**The Real Sail Rule.** Stack photo (0), text fill (1), clipped sail (2), transparent dark text outline (3). Outline and sail share the mask; direction-scene.mjs recalculates it on load/resize. Hide upper layers until ready.

## Shapes

Open square containers; near-square photos; small field corners; pill actions. Do not spread button geometry to sections.

## Components

Native HTML [21st Arrow Fill](https://21st.dev/@hyperiux/components/arrow-fill-button): circle expands, clipped duplicate label changes color, two SVG arrows exchange. Duplicates are aria-hidden. Hero CTA is light on desktop, dark below the mobile scene; Telegram is a text link. Form validation and manual Telegram handoff remain unchanged.

Hero: owned d8ce2ef145868bca.jpg (two yachts and guests). 494a560d16d7cde1.jpg remains in the gallery. Mask points belong to this photo, not a reusable token. CTA motion is (280ms); keyboard/reduced-motion behavior is defined in interface-motion.*.

## Do's and Don'ts

### Do:

- **Do** retain the sea background and open homepage sections.
- **Do** preserve photo / text fill / sail / text outline stacking.
- **Do** preserve services, prices, forms and section order.

### Don't:

- **Don't** apply the homepage layer to product pages automatically.
- **Don't** mix Dubai data or synthetic yacht imagery into Sochi.

## Content authority

The homepage heading is verbatim vlasovsail.com: «Клуб морских путешествий и активного отдыха», verified on the live source 2026-12-06 and in recovery/taplink/sources/home.json. User wording and their own source pages govern copy. Do not invent a slogan or label agent-written copy as approved.
