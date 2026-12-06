// Vertical page scroll remains native. Only the collection's horizontal offset
// changes; touch, wheel and the photo galleries keep their own native behavior.
const initialized = new WeakMap();
const clamp = (value, maximum) => Math.max(0, Math.min(value, maximum));
const pinQuery = '(min-width: 1101px) and (min-height: 640px) and (prefers-reduced-motion: no-preference)';
const settleDuration = 200;

export function initScrollCollections(root = document) {
  if (initialized.has(root)) return initialized.get(root);
  const doc = root.ownerDocument || root;
  const win = doc.defaultView;
  const pinMedia = win.matchMedia(pinQuery);
  const reducedMedia = win.matchMedia('(prefers-reduced-motion: reduce)');
  const header = doc.querySelector('.site-header');
  const hero = doc.body.classList.contains('air-page') && doc.querySelector('.air-hero');
  const previousTheme = doc.documentElement.dataset.headerTheme;
  const listeners = [];
  const variables = ['--collection-travel', '--collection-stage-height', '--collection-x'];
  let frame = 0;
  let measureNeeded = false;
  let destroyed = false;

  function listen(target, type, listener, options) {
    target.addEventListener(type, listener, options);
    listeners.push(() => target.removeEventListener(type, listener, options));
  }

  const collections = [...root.querySelectorAll('[data-scroll-collection]')].flatMap(section => {
    const stage = section.querySelector('[data-scroll-stage]');
    const viewport = section.querySelector('[data-scroll-viewport]');
    const track = section.querySelector('[data-scroll-track]');
    if (!stage || !viewport || !track) return [];
    return [{
      section, stage, viewport, track,
      items: [...track.querySelectorAll('[data-scroll-item]')],
      previous: section.querySelector('[data-collection-prev]'),
      next: section.querySelector('[data-collection-next]'),
      status: section.querySelector('[data-collection-status]'),
      initialPinned: section.classList.contains('is-pinned'),
      initialVariables: variables.map(name => [name, section.style.getPropertyValue(name), section.style.getPropertyPriority(name)]),
      initialPrevious: section.querySelector('[data-collection-prev]')?.getAttribute('aria-disabled'),
      initialNext: section.querySelector('[data-collection-next]')?.getAttribute('aria-disabled'),
      initialStatus: section.querySelector('[data-collection-status]')?.textContent,
      pinned: false, travel: 0, x: 0, top: 88, statusIndex: -1,
      targetX: 0, animationFrom: 0, animationStart: 0, wasInStage: false,
    }];
  });

  function sectionStart(collection) {
    return collection.section.getBoundingClientRect().top + win.scrollY - collection.top;
  }

  function currentX(collection) {
    return collection.pinned
      ? clamp(win.scrollY - sectionStart(collection), collection.travel)
      : clamp(collection.viewport.scrollLeft, collection.travel);
  }

  function itemPosition(collection, item) {
    // Rect differences include padding and avoid offsetParent assumptions.
    return item.getBoundingClientRect().left - collection.viewport.getBoundingClientRect().left
      + (collection.pinned ? collection.x : collection.viewport.scrollLeft);
  }

  function paint(collection, timestamp = win.performance.now(), snap = false) {
    const target = currentX(collection);
    const offset = collection.pinned ? win.scrollY - sectionStart(collection) : 0;
    // scrollY rounds to device pixels while layout coordinates can be fractional.
    const inStage = collection.pinned && offset >= -1 && offset <= collection.travel + 1;
    let moving = false;
    // Geometry changes, stage boundaries and keyboard/focus movement must never
    // reveal the previous stage position while the document is already elsewhere.
    if (snap || !inStage || !collection.wasInStage || reducedMedia.matches) {
      collection.x = target;
      collection.targetX = target;
      collection.animationFrom = target;
      collection.animationStart = timestamp;
    } else {
      if (target !== collection.targetX) {
        collection.animationFrom = collection.x;
        collection.animationStart = timestamp;
        collection.targetX = target;
      }
      const progress = Math.min(1, Math.max(0, timestamp - collection.animationStart) / settleDuration);
      const eased = 1 - (1 - progress) ** 3;
      collection.x = collection.animationFrom + (target - collection.animationFrom) * eased;
      moving = progress < 1 && Math.abs(target - collection.x) > .05;
      if (!moving) collection.x = target;
    }
    collection.wasInStage = inStage;
    if (collection.pinned) {
      collection.section.style.setProperty('--collection-x', `${collection.x}px`);
    }
    collection.previous?.setAttribute('aria-disabled', String(collection.x < 1));
    collection.next?.setAttribute('aria-disabled', String(collection.x >= collection.travel - 1));
    if (!collection.status || !collection.items.length) return moving;
    const index = collection.items.findIndex(item =>
      itemPosition(collection, item) + item.getBoundingClientRect().width > collection.x + 1);
    const activeIndex = index < 0 ? collection.items.length - 1 : index;
    if (activeIndex === collection.statusIndex) return moving;
    collection.statusIndex = activeIndex;
    const title = collection.items[activeIndex].querySelector('h2,h3,h4')?.textContent.trim();
    collection.status.textContent = `Карточка ${activeIndex + 1} из ${collection.items.length}${title ? `: ${title}` : ''}.`;
    return moving;
  }

  function updateHeader() {
    if (!hero || !header) return;
    const rect = hero.getBoundingClientRect();
    const headerBottom = header.getBoundingClientRect().bottom;
    doc.documentElement.dataset.headerTheme = rect.top < headerBottom && rect.bottom > headerBottom ? 'photo' : 'light';
  }

  function measure() {
    let releasedAnchor = null;
    for (const collection of collections) {
      const wasPinned = collection.pinned;
      const previousX = currentX(collection);
      const previousStart = sectionStart(collection);
      const wasInStage = wasPinned && win.scrollY >= previousStart && win.scrollY <= previousStart + collection.travel;
      collection.section.classList.toggle('is-pinned', pinMedia.matches);
      collection.travel = Math.max(0, collection.track.scrollWidth - collection.viewport.clientWidth);
      collection.pinned = pinMedia.matches && collection.travel > 0;
      collection.section.classList.toggle('is-pinned', collection.pinned);
      const stageStyle = win.getComputedStyle(collection.stage);
      const stageTop = parseFloat(stageStyle.top);
      collection.top = Number.isFinite(stageTop) ? stageTop : header?.getBoundingClientRect().height || 88;
      if (collection.pinned) {
        collection.section.style.setProperty('--collection-travel', `${collection.travel}px`);
        collection.section.style.setProperty('--collection-stage-height', `${collection.stage.getBoundingClientRect().height}px`);
        // An earlier native focus or swipe must not add a second horizontal offset.
        collection.viewport.scrollLeft = 0;
      } else {
        variables.forEach(name => collection.section.style.removeProperty(name));
        if (wasPinned) collection.viewport.scrollLeft = clamp(previousX, collection.travel);
        if (wasInStage) releasedAnchor = collection;
      }
    }
    if (releasedAnchor) win.scrollTo({top: sectionStart(releasedAnchor), behavior: 'instant'});
  }

  function render(timestamp = win.performance.now()) {
    frame = 0;
    if (destroyed) return;
    const snap = measureNeeded;
    if (snap) {
      measureNeeded = false;
      measure();
    }
    let moving = false;
    for (const collection of collections) moving = paint(collection, timestamp, snap) || moving;
    updateHeader();
    if (moving) schedule();
  }

  function schedule(needsMeasurement = false) {
    if (destroyed) return;
    measureNeeded ||= needsMeasurement;
    if (!frame) frame = win.requestAnimationFrame(render);
  }

  function moveTo(collection, x, instant) {
    const target = clamp(x, collection.travel);
    const behavior = instant || reducedMedia.matches ? 'instant' : 'smooth';
    if (collection.pinned) win.scrollTo({top: sectionStart(collection) + target, behavior});
    else collection.viewport.scrollTo({left: target, behavior});
    if (behavior === 'instant') paint(collection, win.performance.now(), true);
    schedule();
  }

  function step(collection, direction, instant) {
    const x = currentX(collection);
    const inset = parseFloat(win.getComputedStyle(collection.viewport).scrollPaddingLeft) || 0;
    const stops = [0, ...collection.items.map(item => clamp(itemPosition(collection, item) - inset, collection.travel)), collection.travel];
    const ordered = [...new Set(stops)].sort((a, b) => a - b);
    const target = direction > 0
      ? ordered.find(stop => stop > x + 2) ?? collection.travel
      : ordered.reverse().find(stop => stop < x - 2) ?? 0;
    moveTo(collection, target, instant);
  }

  for (const collection of collections) {
    if (collection.previous) listen(collection.previous, 'click', event => step(collection, -1, event.detail === 0));
    if (collection.next) listen(collection.next, 'click', event => step(collection, 1, event.detail === 0));
    listen(collection.viewport, 'scroll', () => schedule(), {passive: true});
    listen(collection.viewport, 'keydown', event => {
      // Native controls and photo arrows inside cards keep their keyboard events.
      if (event.target !== collection.viewport || event.altKey || event.ctrlKey || event.metaKey) return;
      if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
      event.preventDefault();
      if (event.key === 'Home' || event.key === 'End') moveTo(collection, event.key === 'Home' ? 0 : collection.travel, true);
      else step(collection, event.key === 'ArrowRight' ? 1 : -1, true);
    });
    listen(collection.viewport, 'focusin', event => {
      const item = event.target.closest('[data-scroll-item],[data-scroll-intro]');
      if (!item || !collection.track.contains(item)) return;
      // Refresh first: native focus can scroll the document before focusin fires.
      paint(collection, win.performance.now(), true);
      if (collection.pinned) collection.viewport.scrollLeft = 0;
      const x = currentX(collection);
      const left = itemPosition(collection, item);
      const right = left + item.getBoundingClientRect().width;
      const width = collection.viewport.clientWidth;
      if (left < x - 1) moveTo(collection, left, true);
      else if (right > x + width + 1) {
        const target = right - left <= width ? right - width : left;
        moveTo(collection, target, true);
      }
    });
  }

  listen(win, 'scroll', () => schedule(), {passive: true});
  listen(win, 'resize', () => schedule(true), {passive: true});
  listen(win, 'pageshow', () => schedule(true));
  listen(pinMedia, 'change', () => schedule(true));
  listen(reducedMedia, 'change', () => schedule(true));
  const observer = typeof win.ResizeObserver === 'function' ? new win.ResizeObserver(() => schedule(true)) : null;
  for (const collection of collections) {
    observer?.observe(collection.track);
    observer?.observe(collection.viewport);
    observer?.observe(collection.stage);
  }
  if (header) observer?.observe(header);
  if (hero) observer?.observe(hero);
  if (doc.fonts) {
    doc.fonts.ready.then(() => schedule(true));
    listen(doc.fonts, 'loadingdone', () => schedule(true));
  }

  function destroy() {
    if (destroyed) return;
    destroyed = true;
    if (frame) win.cancelAnimationFrame(frame);
    observer?.disconnect();
    listeners.forEach(remove => remove());
    collections.forEach(collection => {
      collection.section.classList.toggle('is-pinned', collection.initialPinned);
      collection.initialVariables.forEach(([name, value, priority]) => {
        if (value) collection.section.style.setProperty(name, value, priority);
        else collection.section.style.removeProperty(name);
      });
      for (const [button, value] of [[collection.previous, collection.initialPrevious], [collection.next, collection.initialNext]]) {
        if (!button) continue;
        if (value === null) button.removeAttribute('aria-disabled');
        else button.setAttribute('aria-disabled', value);
      }
      if (collection.status) collection.status.textContent = collection.initialStatus;
    });
    if (hero) {
      if (previousTheme === undefined) delete doc.documentElement.dataset.headerTheme;
      else doc.documentElement.dataset.headerTheme = previousTheme;
    }
    initialized.delete(root);
  }

  initialized.set(root, destroy);
  measure();
  render();
  return destroy;
}
