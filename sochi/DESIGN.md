---
name: VLASOVSAIL — Sochi homepage
description: Real owned photography, compact choices and open catalogue grids.
colors:
  sea: "#b8d9da"
  surface: "#cce2df"
  surface-deep: "#a3cbd0"
  ink: "#103e4a"
  muted: "#315d65"
  line: "#82aeb5"
  action: "#104e60"
  action-on: "#edf2e9"
  action-fill: "#c0dad5"
  panel: "#9fc8ce"
  field: "#d5e5df"
  overlay-text: "#f4f8ef"
typography:
  headline:
    fontFamily: "Onest, Arial, sans-serif"
    fontSize: "clamp(28px, 3vw, 40px)"
    fontWeight: 450
    lineHeight: 1.15
    letterSpacing: "-0.025em"
rounded:
  photo: "4px"
  mobile-tile: "3px"
  panel: "6px"
  pill: "999px"
spacing:
  section: "64px"
  section-mobile: "46px"
  grid-gap: "24px"
components:
  button-primary:
    backgroundColor: "{colors.action}"
    textColor: "{colors.action-on}"
    rounded: "{rounded.pill}"
  booking-panel:
    backgroundColor: "{colors.panel}"
    rounded: "{rounded.panel}"
    padding: "40px"
  field:
    backgroundColor: "{colors.field}"
    textColor: "{colors.ink}"
    rounded: "{rounded.photo}"
    padding: "12px"
---

# Design System: VLASOVSAIL — Sochi homepage

## Overview

**Creative North Star: "Real sea, clear choices"**

The homepage is a compact route from a real owned Sochi photograph to programme selection, media, fleet and one contextual enquiry form. experience.css supplies the homepage body tokens; mosaic-gallery.css supplies its media grid. Shared catalogue primitives may also appear on rental pages. Product-specific enquiries remain on their own pages.

**Key Characteristics:**

- Owned Sochi/Sirius photography at restrained source size.
- Onest, sea-tinted backgrounds, flat grids and compact panels.
- Native Arrow Fill buttons and the existing native media viewer.

Sources: assets/experience.css, assets/mosaic-gallery.css, assets/programme-picker.mjs and index.html; build-home-experience.mjs, build-air-hero.mjs and build-mixed-gallery.mjs in github-publication. This records the built interface, not a new business identity.

## Colors

### Primary

Action, light action text and fill use frontmatter tokens. The hero has a light primary button and a dark teal Telegram button; both remain buttons inside the photo, without underlining.

### Neutral

Body explicitly applies sea background and ink text. Muted copy and lines separate content. Form panel and footer use stronger sea tones. Media captions use overlay-text over a transparent-to-dark-sea gradient; video badges use an opaque dark-sea role. These overlays support media identification, not decorative headlines.

## Typography

Local Onest; body (17px /400 /1.65), mobile (16px). Section headings use headline, mobile (29px). Programme labels are (19px /500), mobile (18px); boat names (23px /500), mobile (21px). The only visible brand text is VLASOVSAIL in the header. The h1 is visually hidden and reads VLASOVSAIL. The hero photograph contains two action buttons and no headings, slogans or location label.

## Layout

Header sits in normal flow. Hero width is capped at the real photograph's (1024px); no enlargement. Two actions stay inside the frame. Three compact programme choices follow, stacking below (760px). Media:15 mixed tiles,6 videos; six desktop columns with selected double-width tiles produce three rows, switching to three equal mobile columns. Fleet:7 boat cards plus1 jetski, regular four/three/two-column grid, with no hidden horizontal scroller. Content container is (1180px max); booking panel (1024px max).

One homepage form handles group sailing or fishing. Selection updates the title, summary and product value; rental directs guests to a specific vessel page. No how-booking or booking-repeat section. Reviews are outbound Yandex/Instagram buttons; no Yandex iframe.

## Elevation & Depth

Flat header and catalogue; no raised card shells. Photo overlays are reserved for controls, media captions and video markers. The existing native modal retains its own backdrop.

## Shapes

Near-square photo corners and small panel corners use frontmatter radii; booking panel and mobile menu use panel (6px). Capsular Arrow Fill actions stay distinct from flat catalogue grids. Do not promote isolated pixel positions into system tokens.

## Components

Native HTML [21st Arrow Fill](https://21st.dev/@hyperiux/components/arrow-fill-button) retains circle-to-full fill, clipped duplicate label and two SVG arrows; decorative duplicates are aria-hidden. Telegram uses the same button family. Existing validation prepares a message for manual Telegram handoff, without claiming delivery or booking confirmation.

Mosaic tile hover, caption and lightbox treatment adapts the actually retrieved [21st Masonry Lightbox](https://21st.dev/ayushmxxn/masonry-lightbox/default) (id26223). No React/Framer installation: the existing native viewer continues. Hover zoom is slight, keyboard focus visible; reduced motion removes transitions.

Hero source: owned assets/22a2140eeff331dc.jpg (1024 square), raised sail and guests. Keep source provenance and vessel-specific capacities/prices intact.

## Do's and Don'ts

### Do:

- **Do** keep the hero photograph within its1024px native width.
- **Do** preserve visible focus and reduced-motion behavior.
- **Do** retain the selected programme in the enquiry message.

### Don't:

- **Don't** add slogans or headings over the hero photograph.
- **Don't** restore hidden horizontal scrolling for homepage media or fleet.
- **Don't** mix Dubai imagery or capacities into Sochi content.
