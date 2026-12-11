// The desktop fleet list previews existing cards. Detail links retain their
// native navigation, and each card keeps its independent inner photo gallery.
const initialized = new WeakMap();

export function initFleetSelector(root = document) {
  if (initialized.has(root)) return initialized.get(root);
  const doc = root.ownerDocument || root;
  const win = doc.defaultView;
  const desktop = win.matchMedia('(min-width: 1101px)');
  const reduced = win.matchMedia('(prefers-reduced-motion: reduce)');
  const removers = [];
  let destroyed = false;

  function listen(target, type, handler, options) {
    target.addEventListener(type, handler, options);
    removers.push(() => target.removeEventListener(type, handler, options));
  }

  const selectors = [...root.querySelectorAll('[data-fleet-selector]')].flatMap(section => {
    const rail = section.querySelector('[data-fleet-panels]');
    if (!rail) return [];
    const panels = [...rail.querySelectorAll('.catalog-card[data-fleet-panel]')];
    const choices = [...section.querySelectorAll('a[data-fleet-choice]')];
    const entries = choices.flatMap(link => {
      const panel = panels.find(card => card.dataset.fleetPanel === link.dataset.fleetChoice);
      return panel ? [{link, panel}] : [];
    });
    if (!entries.length) return [];
    return [{
      section, rail, panels, choices, entries,
      selected: entries.find(entry => entry.link.classList.contains('is-active')) || entries[0],
      enhanced: false,
      motion: null,
      initialEnhanced: section.classList.contains('has-fleet-selector'),
      initialScrollLeft: rail.scrollLeft,
      initialPanels: panels.map(panel => ({panel, active: panel.classList.contains('is-active'), hidden: panel.getAttribute('hidden'), inert: panel.getAttribute('inert')})),
      initialChoices: choices.map(link => ({link, active: link.classList.contains('is-active'), current: link.getAttribute('aria-current')})),
    }];
  });

  function cancelMotion(state) {
    const animation = state.motion;
    state.motion = null;
    animation?.cancel();
  }

  function releaseRetiringFocus(state) {
    const focused = doc.activeElement;
    if (!state.panels.some(panel => panel !== state.selected.panel && panel.contains(focused))) return false;
    // Do this before hidden/inert takes effect, so focus never falls to body.
    state.selected.link.focus({preventScroll: true});
    return true;
  }

  function paint(state) {
    for (const panel of state.panels) {
      const active = state.enhanced && panel === state.selected.panel;
      panel.classList.toggle('is-active', active);
      panel.hidden = state.enhanced && !active;
      panel.inert = state.enhanced && !active;
      if (!state.enhanced) {
        panel.removeAttribute('hidden');
        panel.removeAttribute('inert');
      }
    }
    for (const link of state.choices) {
      const active = state.enhanced && link === state.selected.link;
      link.classList.toggle('is-active', active);
      if (active) link.setAttribute('aria-current', 'true');
      else link.removeAttribute('aria-current');
    }
  }

  function select(state, entry, animate = false) {
    if (!state.enhanced || destroyed) return;
    if (state.selected === entry) {
      if (!animate) cancelMotion(state);
      return;
    }
    cancelMotion(state);
    state.selected = entry;
    const movedFocus = releaseRetiringFocus(state);
    paint(state);
    if (!animate || movedFocus || reduced.matches || typeof entry.panel.animate !== 'function') return;
    const animation = entry.panel.animate([
      {clipPath: 'inset(0 10% 0 0)', opacity: .6},
      {clipPath: 'inset(0 0 0 0)', opacity: 1},
    ], {duration: 240, easing: 'cubic-bezier(.23,1,.32,1)'});
    state.motion = animation;
    animation.addEventListener('finish', () => {
      if (state.motion === animation) state.motion = null;
    }, {once: true});
  }

  function updateMode() {
    if (destroyed) return;
    for (const state of selectors) {
      cancelMotion(state);
      state.enhanced = desktop.matches;
      state.section.classList.toggle('has-fleet-selector', state.enhanced);
      if (state.enhanced) releaseRetiringFocus(state);
      paint(state);
      if (state.enhanced) state.rail.scrollLeft = 0;
    }
  }

  for (const state of selectors) {
    for (const entry of state.entries) {
      listen(entry.link, 'mouseenter', () => select(state, entry, true));
      listen(entry.link, 'focus', () => select(state, entry));
    }
    for (const button of state.section.querySelectorAll('button[data-fleet-preview]')) {
      const entry = state.entries.find(candidate => candidate.link.dataset.fleetChoice === button.dataset.fleetPreview);
      if (!entry) continue;
      listen(button, 'focus', () => select(state, entry));
      listen(button, 'click', () => {
        if (!state.enhanced || destroyed) return;
        select(state, entry);
        const photo = entry.panel.querySelector('a[data-photo][tabindex="0"]')
          || entry.panel.querySelector('[data-boat-expand]:not([disabled]),[data-boat-prev]:not([disabled]),[data-boat-next]:not([disabled])');
        photo?.focus({preventScroll: true});
      });
    }
  }
  // A keyboard action finishes any pointer preview immediately. Nothing here
  // intercepts detail links, scrolls, photo controls or native rail movement.
  listen(doc, 'keydown', () => selectors.forEach(cancelMotion), {capture: true});
  listen(desktop, 'change', updateMode);
  listen(reduced, 'change', () => {
    if (reduced.matches) selectors.forEach(cancelMotion);
  });

  function restoreAttribute(element, name, value) {
    if (value === null) element.removeAttribute(name);
    else element.setAttribute(name, value);
  }

  function destroy() {
    if (destroyed) return;
    destroyed = true;
    removers.forEach(remove => remove());
    for (const state of selectors) {
      cancelMotion(state);
      state.section.classList.toggle('has-fleet-selector', state.initialEnhanced);
      for (const {panel, active, hidden, inert} of state.initialPanels) {
        panel.classList.toggle('is-active', active);
        restoreAttribute(panel, 'hidden', hidden);
        restoreAttribute(panel, 'inert', inert);
      }
      for (const {link, active, current} of state.initialChoices) {
        link.classList.toggle('is-active', active);
        restoreAttribute(link, 'aria-current', current);
      }
      state.rail.scrollLeft = state.initialScrollLeft;
    }
    initialized.delete(root);
  }

  initialized.set(root, destroy);
  updateMode();
  return destroy;
}
