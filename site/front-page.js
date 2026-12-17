import { FRONT_LAYOUT_CLASS } from './front-page-layout.js';
import { installMountain } from './mountain.js';
import { installAppWindow } from './front-window.js';

/** The first response and the running page use the same body class to hide the reader controls. */
export const MARKETING_CLASS = 'front-marketing';

/** The theme families the marketing page draws from when the visitor's theme is Random: the clean, good-looking ones, never the terminal green (`ivy`), on the owner's word of 18 November 2026, 6:29pm. A visitor who chose a family keeps it. The bake writes this list into the front page ahead of the theme bootstrap. */
export const MARKETING_FAMILIES = ['sage', 'halcyon', 'pippin', 'bluebell', 'github', 'camellia', 'copperleaf', 'amaranth', 'artemisia'];

/** The one watch on the reading column, kept across redraws of the landing so a redraw never starts a second. */
let marketingWatch = null;

/** Try the app overlays the homepage. Restore the reader controls when navigation replaces the homepage in the column. */
export function holdMarketingPage(root) {
  // A page the script never mounted in a document — a check's stand-in, a detached copy — has no column to watch and no body to dress.
  if (!root || typeof root.closest !== 'function') return;
  const body = root.ownerDocument && root.ownerDocument.body;
  const column = root.closest('.reader-column');
  if (!body || !column) return;
  body.classList.add(MARKETING_CLASS);
  if (marketingWatch || typeof MutationObserver !== 'function') return;
  marketingWatch = new MutationObserver(() => {
    if (column.querySelector(`.document-body.${FRONT_LAYOUT_CLASS}`)) return;
    body.classList.remove(MARKETING_CLASS);
    marketingWatch.disconnect();
    marketingWatch = null;
  });
  marketingWatch.observe(column, { childList: true, subtree: true });
}

export function installFrontMotion(root, held = null) {
  holdMarketingPage(root);
  const page = root.querySelector('.mountain');
  if (!page) return { root, stop() {}, hold: () => null };
  const events = new AbortController();
  const on = (target, type, fn) => target.addEventListener(type, fn, { signal: events.signal });
  const canvas = page.querySelector('.art');
  const scene = canvas?.getContext?.('2d', { alpha: false }) ? installMountain(page, held, events.signal) : null;
  const stopWindow = installAppWindow(root, { marketing: MARKETING_CLASS, onShow: () => scene?.cover(true), onHide: () => scene?.cover(false) });
  const choices = page.querySelectorAll('input[name="wisp-story"]');
  for (const choice of choices) {
    if (choice.id === held?.story) choice.checked = true;
    on(choice, 'keydown', (e) => {
      if (e.key.startsWith('Arrow')) e.stopPropagation();
    });
  }
  const tips = page.querySelectorAll('.define');
  // Let native controls take Tab and activation keys before the reader handles them.
  on(page, 'keydown', (e) => {
    if (e.target.closest('button,a,input') && ['Tab', 'Enter', ' '].includes(e.key)) e.stopPropagation();
  });
  function showTip(button, on) {
    for (const tip of tips) {
      const active = on && tip === button;
      tip.setAttribute('aria-expanded', String(active));
      tip.nextElementSibling.hidden = !active;
    }
  }
  let fixed = null;
  for (const button of tips) {
    on(button, 'pointerenter', (e) => {
      if (e.pointerType === 'mouse' && !fixed) showTip(button, true);
    });
    on(button.parentElement, 'pointerleave', () => {
      if (!fixed && document.activeElement !== button && button.getAttribute('aria-expanded') === 'true') showTip(button, false);
    });
    on(button, 'focus', () => {
      fixed = null;
      showTip(button, true);
    });
    on(button, 'blur', () => {
      fixed = null;
      showTip(button, false);
    });
    on(button, 'click', () => {
      fixed = fixed === button ? null : button;
      showTip(button, !!fixed);
    });
  }
  on(document, 'pointerdown', (e) => {
    if (!e.target.closest('.meaning')) {
      fixed = null;
      showTip(null, false);
    }
  });
  on(document, 'keydown', (e) => {
    if (e.key === 'Escape') {
      fixed = null;
      showTip(null, false);
    }
  });

  on(page, 'click', (event) => {
    const link = event.target.closest('a[href^="#"]');
    if (!link) return;
    const target = page.querySelector(link.getAttribute('href'));
    if (!target) return;
    event.stopPropagation();
    event.preventDefault();
    target.scrollIntoView({ block: 'start' });
  });
  const stop = () => {
    events.abort();
    scene?.stop();
    stopWindow();
    watch.disconnect();
  };
  const watch = new MutationObserver(() => {
    if (!root.isConnected || !root.contains(page)) stop();
  });
  watch.observe(root.closest('.reader-column') || root, { childList: true, subtree: true });
  return { root, stop, hold: () => ({ ...scene?.state(), story: page.querySelector('input[name="wisp-story"]:checked')?.id }) };
}
