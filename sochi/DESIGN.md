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
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "0px"
  programme-photo:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.action-on}"
    rounded: "{rounded.card}"
  booking-panel:
    backgroundColor: "{colors.surface-deep}"
    rounded: "{rounded.card}"
    padding: "40px"
  booking-guide:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.action-on}"
    rounded: "20px"
    padding: "44px 40px 40px"
---

# Design System: VLASOVSAIL — Sochi / Sirius

## Overview

**Creative North Star: "Clear sky, real sailing"**

Clear sky blue, marine ink and cobalt controls support genuine owned Sochi/Sirius photographs. The shared palette and Onest apply across routes. The homepage opens on a full-screen sea photograph with a brief heading and geography, followed by an offer explanation, three complete programme choices, a mixed media wall, a horizontal vessel gallery, a three-step booking guide and sourced reviews. Contextual forms belong to the programme and vessel pages; the homepage guide has direct contact links. This is an interface revision, not a logo redesign or invented brand promise.

**Key Characteristics:**

- Full-screen owned sea photography with concise type over free water.
- 16px cards and 12px controls on blue tonal surfaces.
- Three whole-card programme links, a free media wall and large native vessel galleries.
- Once-only marketing entrances, short control feedback and instant keyboard/reduced-motion behavior.

Ground truth: assets/experience.css, assets/collections.css, assets/programmes.css, assets/actions.css, assets/mosaic-gallery.css, assets/fleet-gallery.mjs, assets/interface-motion.mjs, assets/interface-motion.css and index.html; build-programme-bento.mjs, programme-options/impeccable/{markup.html,style.css}, build-home-experience.mjs, build-mixed-gallery.mjs, build-reviews.mjs and build-air-hero.mjs. The bento helper reuses markup/CSS for main and preview, adapting paths and body scope; main uses body.air-page, preview body.variant--impeccable, with im-* internals. Other component ownership remains unchanged.

## Colors

### Primary

Cobalt action and its light text identify buttons and focus. Hover uses the deeper cobalt token; outlined alternatives use action-stroke or line.

### Neutral

Sea is the shared page background; surface holds vessel cards, surface-deep holds product-page booking panels/footer, ink is body text and muted is supporting text. Programme descriptions are on the sky page below full-photo stages; overlay labels use light text and directional contrast gradients in source-safe regions. No opaque information footers or small photo insets. Existing navigation, media, hero and other surfaces retain their roles.

**The Shared Blue Rule.** Keep the final shared body tokens consistent across routes; the old green palette is not the current system.

## Typography

Local Onest with Arial/sans-serif fallback. Hero and other established type roles remain unchanged. Bento titles use 450 /1.06 /-.035em: sailing clamp(44px,4.5vw,64px), charter clamp(30px,3vw,42px), fishing clamp(28px,2.6vw,37px). Phone titles are 44px/32px/32px, narrowing to 40px/28px/28px. Descriptions 15px /1.6; facts 13px /1.5, 12px in tighter breakpoints. Intro clamp(24px,2.6vw,36px), phone 23px /1.45. Bento actions14px /500 /1.4, at least 44px high, with local 12–13px narrow sizes. Brand and other button/type treatments remain unchanged.

## Layout

The homepage hero fills the width and first viewport (100svh), with an edge-to-edge photograph using cover in its original orientation. Desktop retains 20fb8857bc564bfb.jpg and upper-left copy. Phone uses the native portrait 28da7d7e643eb505.jpg at 60% center, with copy at top:116px (108px at widths up to 360px), not at the bottom. Header navigation overlays the photograph; “Связаться” links to contacts. There is no hero CTA or introductory paragraph. The phone crop preserves the visible cockpit heads, not the whole hull; the mast top is already outside the source. Crop coordinates are implementation details, not system tokens.

The owner selected the Impeccable basis and requested genuinely large photographs in a bento; final visual approval is not asserted. Whole native links run sailing → charter → fishing, opening progulki/, arenda/ and rybalka/. Sailing spans two desktop rows at left; full-photo charter and fishing stack at right. Each photograph fills its .im-stage, with titles, two facts and 44px-minimum action spans over safe areas. Descriptions remain below on the sky page, without thumbnail insets or opaque copy footers. Actions are «О прогулке», «О яхтах», «О рыбалке». At 760px and below all three large photo cells stack. No promotional prices; product, rental and vessel tariffs remain unchanged. build-programme-bento.mjs reuses programme-options/impeccable/{markup.html,style.css} for main and preview, adapting paths and the CSS prefix to body.air-page in assets/programmes.css with im-* internals. Hero and the other sections remain unchanged. Desktop grid 1.08fr/1fr, gap 24px; sailing stage minimum 720px flexes across both right rows at source 90%70%. Charter stage 1.22, center 40%; labels occupy upper-right water. Fishing 1.35 with top alignment, square at 761–1100px and on phones. Phone sailing clamp(430px,115vw,520px), charter 1.12. No photo zoom or rotation.

All six comparisons remain at programmes/. Active main basis Impeccable (#3) appears first, then Hallmark (#5), Meta Astryx (#6), UI/UX Pro Max (#1), Taste (#2), Apple Design (#4). Original numbers remain; choosing the basis is not final visual approval. Impeccable preview and main reuse the same updated bento source. Each full-context copy replaces only #choose. All six keep factual descriptions, six facts, native links and sailing → charter → fishing order without prices. Live frames remain 390px/1200px; six mobile JPEGs and links remain without JavaScript, with 12 saved previews total. Astryx remains the official Meta design system, not an AI model or fabricated skill.

The media section is headed «Наши впечатления». Its wall uses CSS columns: five on desktop, four below 1100px and three on phones. Its 15 tiles contain nine square photos and six videos at native proportions: five 9:16 videos and the photoshoot at 540:676 (approximately 4:5). The first photo is 4d6972d9e2940964.jpg, a guest with a camera under sail; family fishing 82b1e03599bf3a63.jpg replaces d8ce. Tile captions, duration badges and item numbers are absent; a small play icon identifies video. Accessible names, video playback and the native viewer remain.

The homepage fleet is one native horizontal rail with all eight cards: seven source boat records and one jetski, not a claim of seven independently proven vessels. Desktop shows two large slots with a 32px gap; phones use 86%-width cards with a 12px gap and a next-card peek. Each card has a photo window at 1161:957, an independent source-specific photo array and arrows/count/fullscreen controls. Type and name overlay the photo once, over a directional gradient. The stable metadata link below contains capacity and the detail action, without a duplicate heading or rate. Only homepage fleet prices are removed; programme, rental catalogue and vessel-detail tariffs remain. The outer rail owns horizontal swiping; internal photos change through their controls. There is no 4+4 details split. Grandezza/Adel ambiguity remains explicit.

The generic homepage enquiry is removed. The new #booking guide, «Как записаться на прогулку», follows the fleet and precedes reviews: write with date/group, agree time/price/booking conditions, then receive the meeting point/preparation details and meet at the pier. Three desktop columns become a connected vertical sequence on phones. The navy panel has direct manager and telephone links, without fields. Programme and vessel pages retain contextual forms and manual Telegram handoff. Reviews have three short sourced quotes, authors, dates and individual links; 5.0 / 307 ratings is the 2026-12-06 snapshot. Public summaries and the Yandex iframe are absent. The content container is (1180px max), with 16px side gutters on mobile.

## Elevation & Depth

Programme photo cells use real full imagery and directional gradients for contrast; descriptions stay open on the blue page. No resting card shadows, raised text panels or old navy fishing shell. Hero, mobile navigation and modal elevation remain unchanged.

## Shapes

Programme photo stages use 16px corners. Whole links and external descriptions have no enclosing card shell; actions retain 12px corners. Other cards, fields, booking panels, hero, media wall and vessel tools retain their existing geometry.

## Components

**Buttons:** native single-label controls, one shape and no duplicated visual label. Hover deepens cobalt; direct press takes 100ms, and repeated controls remain under 300ms. Focus is visible. Disabled form buttons remain subdued. Keyboard and reduced motion are immediate. Arrow Fill controls are retired.

**Programme entrances:** the owner-selected Impeccable basis is the large-photo bento described above. Full-photo stages carry titles, six facts and 44px actions, with descriptions below. Whole links run sailing → charter → fishing; «О прогулке», «О яхтах», «О рыбалке». No promo prices, nested buttons or form jumps. build-programme-bento.mjs reuses the same Impeccable source on main and preview; final visual approval is not asserted.

**Variant integration:** build-programme-options.mjs retains all six proposals and rewrites relative paths in homepage copies. Active Impeccable #3 comes first, followed by #5/#6 and #1/#2/#4. build-programme-bento.mjs shares Impeccable markup/CSS with main. initProgrammePicker queries select[data-programme] and retains v=20261206-options. Fleet/media/interface-motion imports share v=20261206-bento, including internal imports, so handlers share one module instance. No new booking behavior.

**Astryx implementation:** the separate proposal is one joined marine surface with three choices, becoming consecutive full-width sections on phones. It uses official @astryxdesign/core 0.7.19 components Theme, Card, Grid, VStack (including as="a"), HStack, Heading and Text, rendered with React/React DOM 19.2.3 renderToStaticMarkup. Its marine theme uses defineTheme extending the official neutralTheme and generateThemeCSS. Emitted official StyleX rules are scoped to body.variant--astryx .ax-system; generated theme rules use the local data-astryx-theme identifier. Private CSS-property registrations remain global without styling other surfaces. Local layout/action overrides preserve whole-anchor semantics and 48px action labels. The output is static HTML/CSS, with no browser React runtime. It is an implementation of the official design system, not an invented Astryx skill or a model-labelled native mockup. Source, lockfile, provenance and licence records remain; temporary installed dependencies/CLI are removed.

**Vessel galleries:** the previously retrieved [21st Place Card 7734](https://21st.dev/ravikatiyar162/card-22/default) informed the initial photo → content → price hierarchy. The current large card/rail arrangement adapts the read-only [Barnhouse house gallery](https://zavidovobarn.ru/#houses) in native HTML/CSS/JS. Each source-specific photo links to the native viewer; arrows move a translated photo strip and update its count without changing the metadata. Fullscreen opens the current photo. Homepage names/types sit on the image; only the capacity/detail body links to the vessel page, and it has no price. Rental cards retain their metadata headings and prices with units adjacent to amounts. Photo and outer-rail controls are separate, clamped at their ends and instant for keyboard/reduced motion. All eight cards remain in the rail; there is no disclosure split.

**Booking guide:** a native navy section explains the three human steps and offers one direct manager button and a phone link. Desktop uses numbered columns; phone uses a vertical line with offset numbers. It is not a booking form or automated confirmation. Booking-form references were searched on 21st, but no new reference code was incorporated.

**Media tiles:** the previously retrieved [21st Masonry Lightbox 26223](https://21st.dev/ayushmxxn/masonry-lightbox/default) informed the initial tile/hover/focus treatment. The current native CSS-column wall retains the existing dialog; no React/Framer installation or reference images are imported. [Design Spells / Figma Community](https://designspells.com/spells/unique-hover-animations-for-different-content-types-on-figma-community) informed content-specific feedback: photo tiles zoom slightly, while video tiles move/recolor only their play icon. Captions, duration badges and item numbers are absent from the wall. These are adaptations, not cloned reference code or reference timing claims. No new 21st component was fetched for this revision.

**Motion:** the main hero uses native CSS @keyframes from first paint, without waiting for the JavaScript module graph. initMotion must never replay this entrance. Hero lines enter once at (620ms), with (75ms) stagger and a small upward translation; geography uses (550ms). Photo appearance is opacity-only (650ms), with no animated scale, rotation or crop. Programme anchors including .programme-option-link reveal once on intersection (400ms /55ms stagger). Bento action colour feedback is 180ms; photo geometry remains fixed. Vessel photo strips transition at (240ms) and settle instantly when keyboard/reduced-motion input interrupts. Outer rail arrows use native scrolling, with keyboard arrows operating only when the rail itself is focused. Pointer modal close is short (160ms) and interruptible; Escape preserves native close, focus return and media cleanup. Without JavaScript the CSS entrance completes automatically and source-photo links remain available. Keyboard and reduced-motion interactions are immediate; there is no scroll hijacking or timer-driven scroll.

**Reviews:** three verified Yandex excerpts total 17 quoted words. Each keeps its author, date, five-star rating and individual original-review link. The aggregate 5.0 / 307 ratings belongs to the checked 2026-12-06 snapshot. Public review summaries are removed; their source-audit fields remain. This is sourced social proof, not demo data or a live API counter.

**Hero sources:** desktop assets/20fb8857bc564bfb.jpg (959 square), from the own group programme, with sails not raised; its exact vessel identity is unproven. Mobile assets/28da7d7e643eb505.jpg (960×1280) is the own homepage background, with raised sail, cockpit guests and the Sirius shoreline. Cover at 60% center retains the visible heads; neither a complete hull nor mast is promised. Both retain native orientation and may enlarge beyond native size. They are not 4K; no high-resolution claim is made. Current source URLs, hashes and crop limits are in research_notes/Сайт Сочи 2026-12-06 программы и запись/asset-selection.json; the older desktop audit remains in research_notes/Сайт Сочи 2026-12-06 полноэкранный/media-audit.json. Resolution details are technical documentation, not UI copy.

## Do's and Don'ts

### Do:

- **Do** preserve source-specific photographs, prices, units and capacity distinctions.
- **Do** use the shared blue tokens across routes.
- **Do** keep one visible label per native button and visible keyboard focus.

### Don't:

- **Don't** rotate the source photograph, crop the visible cockpit heads, promise a complete hull/mast or add hero controls over the scene.
- **Don't** imply seven catalogue records prove seven distinct boats; Grandezza/Adel may be aliases.
- **Don't** mix Dubai media, capacities or tariffs into Sochi.
- **Don't** promise high-resolution originals or use AI expansion to hide source limits.
