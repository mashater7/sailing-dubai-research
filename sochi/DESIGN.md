---
name: VLASOVSAIL — Sochi / Sirius
description: Immersive owned sea photography, family editorial typography, five-service rail and native vessel galleries.
colors:
  sea: "#ffffff"
  surface: "#f5f7f8"
  surface-deep: "#edf1f3"
  ink: "#142733"
  muted: "#4a606d"
  line: "#ced8df"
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
  editorial:
    fontFamily: "Oranienbaum, Georgia, serif"
    fontWeight: 400
    lineHeight: 1
    letterSpacing: "-0.035em"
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
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
  editorial-booking:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.sea}"
    rounded: "0px"
---

# Design System: VLASOVSAIL — Sochi / Sirius

## Overview

**Creative North Star: "White space, real sailing"**

The latest owner instruction sets a white page background, like Pappas, with a faint decorative nautical compass; it supersedes the previous sea-blue background. White space, restrained navy and cobalt support genuine owned Sochi/Sirius photography. Local Oranienbaum supplies expressive editorial headlines and Onest supplies body text; the existing Onest hero remains unchanged. Homepage order is hero → choose → moments → reserve → fleet → booking → reviews → reserve-repeat → faq → footer. The homepage has no #family history section. The separate about/ page, titled «Наша история и капитаны», preserves the sourced family story and five own-site biographies/portraits: Alexander Vlasov, Klim Vlasov, Konstantin Koren, Oleg Samarsky and Maria Terentyeva. Source: vlasovsail.ru and build-family-story.mjs. Published biographies do not verify the current roster or assign a captain to a present vessel; the Arabella restoration date is not a company founding date.

**Key Characteristics:**

- Full-screen owned sea photography with concise type over free water.
- Existing card/control geometry on restrained white and pale neutral surfaces.
- Five service links in a native horizontal rail, a free media wall, two identical booking invitations and large native vessel galleries; sourced family portraits remain on about/.
- Once-only marketing entrances, short control feedback and instant keyboard/reduced-motion behavior.

Ground truth: build-fleet-selector.mjs, assets/fleet-selector.css, assets/fleet-selector.mjs, build-editorial-experience.mjs, build-family-story.mjs, build-editorial-booking.mjs, assets/editorial.css, assets/family-story.css and assets/editorial-booking.css, alongside unchanged hero/media/fleet/review modules. Historical comparison sources remain separate under programme-options/.

## Colors

### Primary

Cobalt action and its light text identify buttons and focus. Hover uses the deeper cobalt token; outlined alternatives use action-stroke or line.

### Neutral

White is the shared page background, restrained navy is body text, pale neutrals support surfaces, and cobalt identifies actions. Editorial short facts, titles and actions sit above square photographs; long descriptions are removed. The large reserve section reverses to navy with white lettering and a white circular native summary. No promotional prices appear on the homepage.

**The White Background Rule.** Use a white main background with restrained navy/cobalt and a faint decorative nautical compass; this latest owner instruction supersedes the previous blue background.

## Typography

Active local Oranienbaum/Georgia/serif is var(--editorial-font), weight 400. The collection intro is clamp(64px,5.556vw,96px), service titles clamp(40px,3.333vw,56px), and service facts 15px Onest with 17px actions. At ≤760px the intro is 50px, service titles 40px, facts 13px and actions 15px. Desktop fleet choice names are clamp(56px,6.667vw,96px); phone fleet overlay names are 34px. Body and hero remain Onest, generally 16px. Booking/about display uses the same active Oranienbaum variable. This sets a clear display/body hierarchy instead of making every line large. Oranienbaum-LICENSE.txt preserves OFL; Cormorant files remain archival.

## Layout

The homepage hero fills the width and first viewport (100svh), with an edge-to-edge photograph using cover in its original orientation. Desktop retains 20fb8857bc564bfb.jpg and upper-left copy. Phone uses the native portrait 28da7d7e643eb505.jpg at 60% center, with copy at top:116px (108px at widths up to 360px), not at the bottom. Header navigation overlays the photograph; “Связаться” links to contacts. There is no hero CTA or introductory paragraph. The phone crop preserves the visible cockpit heads, not the whole hull; the mast top is already outside the source. Crop coordinates are implementation details, not system tokens.

The current #choose introduction prioritizes the visitor’s product: «Прогулки на яхтах», short «Сочи и Сириус» locality and a direct progulki/ link. It replaces the company-first introduction; the sourced family history remains on about/. On phones the heading is above the native horizontal rail and its first slide is the actual sailing service, with no swipe instruction or intro slide. Short facts, titles and actions remain above square own-source photographs; no long descriptions or visible numbering. Only #choose uses scroll-collections.css/.mjs. At width ≥1101px, height ≥640px and no reduced motion, its intro+service track follows native vertical page travel in a sticky stage below the 88px header. Retargeting is finite 200ms cubic ease-out; stage boundaries, keyboard and focus settle instantly. Compass remains static. Reduced-motion/smaller viewports keep native horizontal overflow. The fleet uses a separate selector, not a pinned horizontal collection.

All six earlier proposals remain at programmes/ as archived comparisons: UI/UX Pro Max, Taste, Impeccable, Apple Design, Hallmark and official Meta Astryx. None is the current homepage. Original numbering, full-context routes, 390px/1200px live frames, six no-JavaScript mobile JPEGs and 12 saved previews remain. Their historical three-service blocks retain sailing → charter → fishing, identical factual copy and no promotional prices. See programmes/README.md.

«Наши впечатления» is one native horizontally overflowing .media-mosaic rail containing .media-rows with three .media-row rows of five items each. All 15 items remain:8 square photos+7 native-aspect videos (six 9:16 and the 540×676photoshoot). Common row height is 240px desktop / 190px phone; widths follow source proportions, photos stay square and portrait videos remain uncut. Only an SVG play icon marks video; no tile captions, durations or numbers. Header arrow controls data-gallery-prev/next use the existing gallery module. Accessible names, viewer and original fishing134 remain. The unchanged decorative sailboat is 760px desktop, 850px above 1600px, 420px phone; compass/booking decorations remain.

The fleet now follows the later Pappas .hover_wrap reference: at width ≥1101px an enhanced left sticky 3:2 preview sits beside eight vertical native vessel-detail links. Hover/focus selects exactly one existing catalogue panel without selecting by scroll; clicking a link retains its normal detail-page route. The 240ms clip/opacity transition is skipped for keyboard and reduced motion. Each boat keeps its independent inner photo arrows and fullscreen state. On phones or without JavaScript, all eight existing photo cards remain in a native horizontal rail, with a visible «Весь флот» link. No visible numbers/counters. The eight source cards are seven boat records plus jet ski; Grandezza/Adel may be aliases, and all source-specific capacities and non-homepage tariffs remain unchanged.

Homepage order is hero → choose → moments → reserve → fleet → booking → reviews → reserve-repeat → faq → footer. A large navy invitation with white lettering, «Проведём этот день в море.», occurs twice: #reserve follows the media wall before the fleet; #reserve-repeat follows reviews before FAQ. Both use the same styling and independent native disclosures/forms with unique identifiers: reserve / reserve-form / home-reserve-form, and reserve-repeat / reserve-repeat-form / home-reserve-repeat-form. buildEditorialBooking accepts id="reserve" by default. Each form initially shows only format, date, required phone; optional name/guests/message are disclosed in the same form. Existing runtime validates and prepares a Telegram draft; the guest sends it to @vlasovsail. Direct contacts work without JavaScript; no automatic sent/confirmed claim. The compact #booking guide remains after fleet, with three human steps. Contextual programme/vessel forms remain. The section heading is «Отзывы». The actual official Yandex iframe loads lazily from https://yandex.ru/maps-reviews-widget/66003105146?comments at 560px high; Yandex controls its contents. No locally curated three-quote selection or copied aggregate rating remains. Visible native external links lead to the own Yandex organisation 66003105146, Sputnik profile 364014 and Tripster Adler experience 35989, plus a Yandex fallback below the frame. Tripster guide 770433 mixes Dubai and is not used as the review destination. Source: build-reviews.mjs and assets/reviews-widget.css.

## Elevation & Depth

Editorial services use square owned photographs with short facts, display headings and actions above; card descriptions are absent. The about-page family section uses sourced portraits; no #family section is rendered on the homepage. The dark reserve section is full-width with a large round action; no tiny card enclosure. Existing hero, navigation and modal elevation remain.

## Shapes

Editorial service photographs retain 5px corners. The reserve summary is a desktop circle and a phone pill with 56px minimum height; native fields use a bottom line and 16px input text. Optional details remain a disclosure in the same form. Fleet geometry and keyboard paths stay unchanged.

## Components

**Buttons:** native single-label controls, one shape and no duplicated visual label. Hover deepens cobalt; direct press takes 100ms, and repeated controls remain under 300ms. Focus is visible. Disabled form buttons remain subdued. Keyboard and reduced motion are immediate. Arrow Fill controls are retired.

**Programme entrances:** The current #choose introduction prioritizes the visitor’s product: «Прогулки на яхтах», short «Сочи и Сириус» locality and a direct progulki/ link. It replaces the company-first introduction; the sourced family history remains on about/. On phones the heading is above the native horizontal rail and its first slide is the actual sailing service, with no swipe instruction or intro slide. Short facts, titles and actions remain above square own-source photographs; no long descriptions or visible numbering.

**Variant integration:** build-programme-options.mjs retains six archived proposals, with no active-main winner. initProgrammePicker queries select[data-programme] at v=20261206-options; both homepage product selects deliberately have no data-programme attribute. Collection/fleet/shared-motion use 20261207-scroll; media-gallery and its shared interface-motion import use 20261207-scroll.

**Astryx implementation:** the separate proposal is one joined marine surface with three choices, becoming consecutive full-width sections on phones. It uses official @astryxdesign/core 0.7.19 components Theme, Card, Grid, VStack (including as="a"), HStack, Heading and Text, rendered with React/React DOM 19.2.3 renderToStaticMarkup. Its marine theme uses defineTheme extending the official neutralTheme and generateThemeCSS. Emitted official StyleX rules are scoped to body.variant--astryx .ax-system; generated theme rules use the local data-astryx-theme identifier. Private CSS-property registrations remain global without styling other surfaces. Local layout/action overrides preserve whole-anchor semantics and 48px action labels. The output is static HTML/CSS, with no browser React runtime. It is an implementation of the official design system, not an invented Astryx skill or a model-labelled native mockup. Source, lockfile, provenance and licence records remain; temporary installed dependencies/CLI are removed.

**Vessel selector and galleries:** The fleet now follows the later Pappas .hover_wrap reference: at width ≥1101px an enhanced left sticky 3:2 preview sits beside eight vertical native vessel-detail links. Hover/focus selects exactly one existing catalogue panel without selecting by scroll; clicking a link retains its normal detail-page route. The 240ms clip/opacity transition is skipped for keyboard and reduced motion. Each boat keeps its independent inner photo arrows and fullscreen state. On phones or without JavaScript, all eight existing photo cards remain in a native horizontal rail, with a visible «Весь флот» link. No visible numbers/counters. The eight source cards are seven boat records plus jet ski; Grandezza/Adel may be aliases, and all source-specific capacities and non-homepage tariffs remain unchanged.

**Booking guide and repeated reserve forms:** The two independent navy invitations keep «Проведём этот день в море.» and now use «Подскажем свободное время и поможем выбрать прогулку.» without repeated locality. Their native summary is «Узнать свободные даты»: desktop keeps the circle, phone uses a full-width 56px pill. Initially each form shows only format, date and required phone. Name, guest count and 500-character message stay inside native details «Добавить детали (необязательно)» in the same form; FormData, validation and guest-sent Telegram draft behavior are unchanged. Header «Узнать даты» links to ./#reserve-form with data-open-booking; safe URL handling opens the same-page native disclosure on the first click. Neither delivery nor reservation is automatic. Existing unique reserve/reserve-form/home-reserve-form and reserve-repeat/reserve-repeat-form/home-reserve-repeat-form chains and layout positions remain. The three-step guide and both established block positions remain.

**Media tiles:** «Наши впечатления» is one native horizontally overflowing .media-mosaic rail containing .media-rows with three .media-row rows of five items each. All 15 items remain:8 square photos+7 native-aspect videos (six 9:16 and the 540×676photoshoot). Common row height is 240px desktop / 190px phone; widths follow source proportions, photos stay square and portrait videos remain uncut. Only an SVG play icon marks video; no tile captions, durations or numbers. Header arrow controls data-gallery-prev/next use the existing gallery module. Accessible names, viewer and original fishing134 remain. The unchanged decorative sailboat is 760px desktop, 850px above 1600px, 420px phone; compass/booking decorations remain. Earlier21stMasonry Lightbox informed initial hover/focus styling only; CSS-column masonry is no longer the active layout.

**Motion:** Hero entrance remains first-paint CSS without replay. assets/editorial.mjs?v=20261207-layout adds once-only heading entrances (560ms, 24px rise) and about-page portrait clip-mask entrances (680ms), cubic-bezier(.16,1,.3,1); service cards do not receive duplicate reveal handlers. Keyboard/reduced-motion cancels these enhancements. Collection/fleet/shared interface-motion imports use 20261207-scroll; media-gallery uses 20261207-scroll while importing that same shared motion instance. Native no-JavaScript content, modal Escape/focus return and media cleanup remain usable.

**Reviews:** The section heading is «Отзывы». The actual official Yandex iframe loads lazily from https://yandex.ru/maps-reviews-widget/66003105146?comments at 560px high; Yandex controls its contents. No locally curated three-quote selection or copied aggregate rating remains. Visible native external links lead to the own Yandex organisation 66003105146, Sputnik profile 364014 and Tripster Adler experience 35989, plus a Yandex fallback below the frame. Tripster guide 770433 mixes Dubai and is not used as the review destination. Source: build-reviews.mjs and assets/reviews-widget.css.

**Hero sources:** desktop assets/20fb8857bc564bfb.jpg (959 square), from the own group programme, with sails not raised; its exact vessel identity is unproven. Mobile assets/28da7d7e643eb505.jpg (960×1280) is the own homepage background, with raised sail, cockpit guests and the Sirius shoreline. Cover at 60% center retains the visible heads; neither a complete hull nor mast is promised. Both retain native orientation and may enlarge beyond native size. They are not 4K; no high-resolution claim is made. Current source URLs, hashes and crop limits are in research_notes/Сайт Сочи 2026-12-06 программы и запись/asset-selection.json; the older desktop audit remains in research_notes/Сайт Сочи 2026-12-06 полноэкранный/media-audit.json. Resolution details are technical documentation, not UI copy.

## Do's and Don'ts

### Do:

- **Do** preserve source-specific photographs, prices, units and capacity distinctions.
- **Do** use the current white/navy/cobalt tokens across routes.
- **Do** keep one visible label per native button and visible keyboard focus.

### Don't:

- **Don't** rotate the source photograph, crop the visible cockpit heads, promise a complete hull/mast or add hero controls over the scene.
- **Don't** imply seven catalogue records prove seven distinct boats; Grandezza/Adel may be aliases.
- **Don't** mix Dubai media, capacities or tariffs into Sochi.
- **Don't** promise high-resolution originals or use AI expansion to hide source limits.


## Revision evidence
Current working scope: 14 primary pages and 74 media assets, including five sourced captain portraits. The atmospheric wake photo contains no rider; no equipment or tariff claims follow from it. Evidence directory: research_notes/Сайт Сочи 2026-12-07 прокрутка Pappas/. Fresh verification evidence is supplied separately; these design records do not establish publication or final passing checks.

The 15-tile wall now has eight square photos and seven native-aspect videos (six 9:16 and the 540×676 photoshoot). Owned fishing video [Telegram /134](https://t.me/vlasovsailfamily/134), 5.32 seconds, 540×960 H.264 with original AAC sound, replaces the repeated 19fda0a17f402092.jpg wall tile; its service-card use is unchanged. Provenance: research_notes/Сайт Сочи 2026-12-07 видео рыбалки/.


**Pappas scroll/navigation:** Only #choose uses the pinned horizontal collection; #fleet uses the later Pappas .hover_wrap selector with one sticky 3:2 preview and a vertical native-link list. Native page scroll does not select vessels. Header remains fixed at 88px desktop / 80px phone, transparent over hero and white after. Both retain native smaller-screen/no-JavaScript alternatives.


**Short desktop height:** Programme card width remains height-aware: clamp(260px,min(22.222vw,calc(100svh - var(--collection-header) - 280px)),440px); programme titles use 40px at desktop heights ≤700px. The fleet is independent: its 3:2 preview is capped at calc(100svh - 240px), with a sticky top derived from the 88px header and available viewport height; the former fleet horizontal-collection clamp is no longer the active layout.


**Fleet entry geometry and keyboard preview:** The enhanced desktop section itself owns a two-column grid: the heading is in the right first row, the menu in the right second row, and the left sticky preview spans rows 1/3; .fleet-selector-layout uses display:contents. At desktop viewport heights ≤800px the section uses 48px block padding so its entry geometry fits. Each native vessel-detail link is followed by a desktop-only button.fleet-preview-jump[data-fleet-preview], visually hidden until keyboard focus but present in the tab/accessibility order. Focusing it selects that vessel instantly; activation moves focus into the active photo link or available panel control. Enter on the original vessel link still follows its native detail route. No scroll-based selection is added.

## Paired nautical backgrounds

The original Pappas `.split_svg` sailboat from its Legacy section appears on the right of #moments, opposite the unchanged left compass in #choose. The path-only SVG has 0.1 internal opacity; its noninteractive, aria-hidden background layer uses 0.5 opacity for an effective 5%, matching the compass. Full-width clipped white section contains the original 1180px media wall in .moments-inner. Desktop drawing is 760px (850px above1600); mobile420px. Media counts, proportions and viewer remain unchanged. Source: build-mixed-gallery.mjs, assets/mosaic-gallery.css and assets/pappas-sailboat.svg.

The #booking guide repeats the original 5% compass behind its heading and three steps, clipped to the section and excluded from pointer interaction. Desktop layer850×850 at left−180/top−120; mobile750×760 at left−150/top−40. Reading order, copy and steps stay unchanged.


**Official review widget:** The section heading is «Отзывы». The actual official Yandex iframe loads lazily from https://yandex.ru/maps-reviews-widget/66003105146?comments at 560px high; Yandex controls its contents. No locally curated three-quote selection or copied aggregate rating remains. Visible native external links lead to the own Yandex organisation 66003105146, Sputnik profile 364014 and Tripster Adler experience 35989, plus a Yandex fallback below the frame. Tripster guide 770433 mixes Dubai and is not used as the review destination. Source: build-reviews.mjs and assets/reviews-widget.css. Its CSS is assets/reviews-widget.css; frame max-width760px and height560px. The visible external fallback remains available without relying on iframe contents.


## Главная — правки 8 декабря 2026

Эта редакция заменяет прежние описания главной ниже: единый Onest для всех её заголовков и названий яхт; карточки направлений целиком кликабельны, без вложенных плашек «О рыбалке» и аналогов. Фотографии впечатлений и видеоотзывы сохранены. Между фотоблоком записи и заголовком флота — 112px на компьютере и 72px на телефоне. Три шага записи раскрываются нативно, доступны с клавиатуры и без JS; действия ведут к форме, звонку и контактам. Ссылки на площадки отзывов текстовые, без обводок. После FAQ — контакты и карта Яндекса организации 66003105146. Адрес сверён с карточкой организации 8 декабря: Голубая улица, 1А, Сириус. Номер причала не обещается из-за расхождения источников; точку согласует менеджер.

SEO главной: описательный title и description, один H1, сохранены ссылки на пять услуг и страницы флота. Это прежнее предпросмотровое размещение: noindex/nofollow и Disallow остаются до коммерческого запуска. Заявка по-прежнему только подготавливает Telegram-сообщение. Свежая проверка: node github-publication/scripts/homepage-revision-check.mjs; размеры 1440/768/390/320, клавиатура, форма, галереи, FAQ, отсутствие горизонтального переполнения.


## Интерактивный выбор прогулки — 8 декабря 2026

Актуальный #booking заменяет прежние три раскрывающихся шага на «Соберите свой день в море». Форматы «Под парусом», «За уловом», «Только свои» переключают реальные собственные фото, сюжет и ссылку программы. Солнце можно двигать напрямую или через нативный range/клавиши/пресеты; при выборе дневного моря парусный кадр меняется на соответствующую дневную фотографию. Счётчик 1–10 гостей управляет попутчиками и пожеланием; это не лимит конкретной яхты и не проверка наличия. «Удивите меня» всегда предлагает другой формат. Telegram-ссылка содержит текущий формат, желаемое время и число гостей; дату, наличие и стоимость подтверждает менеджер. Сайт сам ничего не отправляет.

На телефоне выбор формата стоит перед фотосценой. Без JS остаются реальная фотография и прямая ссылка менеджера. Нет автопереключения, бесконечных анимаций или новых зависимостей; reduced motion отключает переходы. Исходники: build-sea-planner.mjs, assets/sea-planner.css, assets/sea-planner.mjs, assets/sea-planner-model.mjs. Контакты, карта, остальные разделы сохранены. Проверки: sea-planner.test.mjs, sea-planner-check.mjs, enquiry.test.mjs и verify-sochi.mjs.
