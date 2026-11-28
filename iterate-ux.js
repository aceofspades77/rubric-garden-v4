/* Rubric Garden: three Lab-wide usability fixes, kept in one file so they can be taken out together.
   1. The top bar, while the Iteration Lab is open: hides what belongs to drafting (the project picker, the 500-row goal, the example
      banner, the drafting save note) and shows the Lab's own save state in its place. The Lab saves its work whatever the drafting project is.
   2. The step bar: two lines on a wide window, so every step shows. On a narrow one it scrolls and keeps the open step in view.
   3. Keyboard focus: after the Lab redraws a step, focus goes back to where it was, or to the nearest control that is still there.
   Loaded by index.html after iterate.js. Uses window.__iterate.ext.pre and .post, which iterate.js runs before and after each redraw.
   Take the script tag out and the Lab behaves as it did before. */
(function () {
'use strict';
const I = window.__iterate; if (!I || !I.ext || !I.ext.pre || !I.ext.post) return;
const LAB = 'body:has(#tab-iterate:not([hidden]))';
document.head.append(Object.assign(document.createElement('style'), { textContent: `
${LAB} .top .proj,${LAB} #prog,${LAB} #exBanner,${LAB} #saveState{display:none!important}
.top .itSave{display:none} ${LAB} .top .itSave{display:inline-flex}
@media (min-width:701px){#tab-iterate nav.tsteps{flex-wrap:wrap;overflow-x:visible;row-gap:.15rem}}
` }));

/* ---------- 1. the Lab's own save line. iterate.js writes its text (note()) into every .itSave ---------- */
const tools = document.querySelector('.top .toolsr');
if (tools && !tools.querySelector('.itSave')) tools.prepend(Object.assign(document.createElement('span'), { className: 'save itSave' }));

/* ---------- 2. the open step stays in view when the step bar scrolls ---------- */
const keepStep = () => {
  const n = document.querySelector('#tab-iterate nav.tsteps'), on = n && n.querySelector('button.on'); if (!on || n.scrollWidth <= n.clientWidth + 1) return;
  n.scrollLeft += on.getBoundingClientRect().left - n.getBoundingClientRect().left - (n.clientWidth - on.offsetWidth) / 2;
};
let rz = 0; window.addEventListener('resize', () => { clearTimeout(rz); rz = setTimeout(keepStep, 120); });

/* ---------- 3. focus goes back to where it was ----------
   A redraw replaces every element of the step, so the control that had the focus is gone. Before the redraw, remember() notes how to find
   it again: its id, else its map code, else its aria-label, else its tag and words (digits left out, because counts change). It also notes
   the row or panel it sat in. After the redraw, restore() looks there first, then in the card, and gives the focus back without scrolling. */
const FOCUSABLE = 'a[href],button,input,select,textarea,summary,[tabindex]';
const lab = () => document.getElementById('tab-iterate');
const cands = root => [...root.querySelectorAll(FOCUSABLE)].filter(e => !e.disabled && e.tabIndex >= 0 && e.getClientRects().length);   // what Tab can reach. A heading that was only given the focus by script (tabindex -1) does not count, or positions would shift between redraws
const keyOf = e => e.id ? '#' + e.id : e.dataset.code ? 'code:' + e.dataset.code : e.classList.contains('clb') ? 'clb' : e.getAttribute('aria-label') ? 'aria:' + e.getAttribute('aria-label') : e.tagName + ':' + (e.textContent || '').replace(/[\d\s]+/g, ' ').trim().slice(0, 40);
const q = v => String(v).replace(/["\\]/g, '\\$&');
let mark = null, wait = null, shown = '';   // shown: the step the last redraw drew. go() changes the step before it redraws, so the step is compared after, not before
function remember() {
  const m = lab(), a = document.activeElement; mark = null;
  if (!m || !a || a === document.body || !m.contains(a)) return;
  const sc = a.closest('[data-hole],[data-for],[data-row],#dm-detail'), big = a.closest('section[id]'), key = keyOf(a);
  const small = !sc || sc === a ? '' : sc.id ? '#' + sc.id : sc.dataset.hole ? '[data-hole="' + q(sc.dataset.hole) + '"]' : sc.dataset.for ? '[data-hole="' + q(sc.dataset.for) + '"]' : '[data-row="' + q(sc.dataset.row) + '"]';
  const same = root => cands(root).filter(e => keyOf(e) === key);
  let sel = null; try { if (a.tagName === 'TEXTAREA' || (a.tagName === 'INPUT' && /^(text|search|url|tel|)$/.test(a.type || ''))) sel = [a.selectionStart, a.selectionEnd]; } catch (e) { }
  mark = { key, small, i: small ? same(sc).indexOf(a) : -1, ord: small ? cands(sc).indexOf(a) : -1, big: big ? '#' + big.id : '', bi: same(big || m).indexOf(a), sel };
}
function find(k) {
  const m = lab(); if (!m || !k) return null;
  if (k.key.charAt(0) === '#') { const e = document.getElementById(k.key.slice(1)); return e && m.contains(e) ? e : null; }
  const same = root => cands(root).filter(e => keyOf(e) === k.key);
  const sc = k.small ? m.querySelector(k.small) : null;
  if (sc) { const s = same(sc), c = cands(sc); return s[k.i] || s[0] || c[Math.min(Math.max(k.ord, 0), c.length - 1)] || null; }
  const s = same((k.big && m.querySelector(k.big)) || m);
  return s[k.bi] || s[s.length - 1] || null;
}
function restore(t) {
  const m = lab(), a = document.activeElement, moved = !!t && shown !== '' && I.IT.step !== shown; shown = t ? I.IT.step : '';
  if (!m || document.querySelector('#modal.on') || (a && a !== document.body && m.contains(a))) { mark = null; return; }   // a dialog is open, or the step has already put the focus somewhere on purpose
  let el = null;
  if (mark && moved) el = m.querySelector('nav.tsteps button.on');   // a new step: the focus goes to its button in the step bar, not to a look-alike control further down
  else el = find(mark) || find(wait);
  if (el) { el.focus({ preventScroll: true }); if (mark && mark.sel && el.setSelectionRange) { try { el.setSelectionRange(mark.sel[0], mark.sel[1]); } catch (e) { } } wait = null; }
  else if (mark && mark.key === 'clb') {   // "Run Claude" turns into "Claude is reading" while it works: wait there, and come back to the button when it returns
    wait = mark; const w = ((mark.big && m.querySelector(mark.big)) || m).querySelector('.working'); if (w) { w.tabIndex = -1; w.focus({ preventScroll: true }); }
  }
  mark = null;
}
I.ext.pre.push(remember); I.ext.post.push(restore, keepStep);
window.__iterateUx = { keepStep };
})();
