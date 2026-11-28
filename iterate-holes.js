/* Rubric Garden: three parts added to the Iteration Lab.
   1. The data map: the author's data inventory, picked by code (A1, B2, ...).
   2. The hole list: what a model would need for the task and whether the author has it. "Run Claude" builds or checks it.
   3. Row notes: a note box per rubric row, then "Run Claude on my notes" turns the notes into rubric suggestions.
   Loaded by index.html after iterate.js and lala-seed.js. Uses the hooks iterate.js exposes on window.__iterate (ext, api).
   The Lab's rule holds here too: text the user wrote is only ever changed by the user, or by a Claude suggestion the user accepted.
   Data added to a task (all optional): t.dmap, t.holes, t.holeRun, t.holeSeed, t.notes. See PLAN.md section 3.3. */
(function () {
'use strict';
const I = window.__iterate; if (!I || !I.ext || !I.api) return;
const { h, uid, clip, clone, toast, cur, touch, render, go, run, claudeBar, ctx, rubricApply, act, rowNo, whoChip, tile, saveFile, copy, csvCell, stem, jaccard, tokset, pickFile, openSugs, HITLAB, TRI, SPARK, STRAT, HOUSE } = I.api;
const NL = '\n';
const seed = () => window.__lalaSeed || null;
const hasBinder = () => I.ext.steps.some(x => x.key === 'binder');   // the Binder review step (iterate-binder.js), which sits between this file's two steps when it is loaded
const U = { open: null, filt: 'all', part: '', code: '', nf: 'all', tools: false, gone: null, mapUndo: null };   // what is open or filtered on screen, and the last thing removed (so it can be put back). Not saved.

/* ---------- styles. Every class starts with dm- (data map), hl- (hole list) or rn- (row notes) ---------- */
document.head.append(Object.assign(document.createElement('style'), { textContent: `
.dm-legend{display:flex;flex-wrap:wrap;gap:.35rem 1rem;align-items:center;font-size:.86rem;color:var(--ink2);margin:.5rem 0}
.dm-legend span{display:inline-flex;align-items:center;gap:.35rem}
.dm-sw{display:inline-block;width:1.1rem;height:.8rem;border-radius:4px;border:1.5px solid}
.dm-sw.dm-pk{background:#fff;border:2.5px solid var(--ink)}
.dm-groups{display:grid;grid-template-columns:repeat(auto-fill,minmax(13.5rem,1fr));gap:.7rem;margin-top:.6rem}
.dm-group{background:rgba(255,255,255,.5);border:1px solid rgba(255,255,255,.85);border-radius:16px;padding:.5rem .6rem;min-width:0}
.dm-group h3{font-size:.95rem;margin:0 0 .45rem;font-family:var(--display);font-weight:600}
.dm-codes{display:grid;gap:.35rem}
.dm-code{display:grid;grid-template-columns:auto minmax(0,1fr);gap:.05rem .45rem;align-items:baseline;text-align:left;border:1.5px solid;border-radius:12px;padding:.35rem .55rem;cursor:pointer;font:inherit;color:var(--ink);width:100%}
.dm-code b{font-size:.95rem} .dm-code .dm-nm{font-weight:600;font-size:.9rem;overflow-wrap:anywhere} .dm-code .dm-dt{grid-column:2;font-size:.8rem;color:var(--ink2);overflow-wrap:anywhere}
.dm-code .dm-meta{grid-column:1/-1;display:flex;flex-wrap:wrap;gap:.3rem;align-items:center;font-size:.76rem;font-weight:700}
.dm-code:hover{filter:brightness(.97)} .dm-code:focus-visible{outline:3px solid var(--ta);outline-offset:2px}
.dm-code.dm-on{box-shadow:0 0 0 3px rgba(31,157,120,.45)}
.dm-code.dm-pk{border:2.5px solid var(--ink)} .dm-tick{display:inline-grid;place-items:center;width:1.15rem;height:1.15rem;border-radius:99px;background:var(--ink);color:#fff;font-size:.72rem}
.dm-nh{background:rgba(255,255,255,.8);border-radius:99px;padding:0 .45rem;color:var(--ink2)}
.dm-c-green{background:#e3f5ea;border-color:#8fcfa9} .dm-c-purple{background:#f3e6f7;border-color:#c9a1d9} .dm-c-yellow{background:#fff6cf;border-color:#e6cc6a}
.dm-c-peach{background:#ffe8da;border-color:#efb18b} .dm-c-grey{background:#eeeeee;border-color:#bdbdbd}
.dm-detail{margin-top:.8rem;background:rgba(255,255,255,.8);border:1.5px solid var(--line);border-radius:16px;padding:.7rem .9rem}
.dm-detail h3{margin:0 0 .2rem;font-size:1.05rem} .dm-detail textarea{min-height:3.2rem}
.dm-sum{margin:.7rem 0 0;font-weight:600} .dm-form{display:grid;grid-template-columns:repeat(auto-fill,minmax(9rem,1fr));gap:.45rem;margin-top:.5rem}
.dm-form label,.hl-form label{display:grid;gap:.15rem;font-size:.84rem;color:var(--ink2)}
#hl-list .ttiles{grid-template-columns:repeat(auto-fit,minmax(6.5rem,1fr))}
.hl-filters{display:flex;flex-wrap:wrap;gap:.35rem;align-items:center;margin:.6rem 0}
.hl-filters select{width:auto;max-width:100%}
.hl-tbl{border-collapse:collapse;width:100%;min-width:66rem}
.hl-tbl th{text-align:left;font-family:var(--display);font-weight:500;font-size:.86rem;color:var(--ink2);padding:.5rem .5rem;border-bottom:1px solid var(--line);white-space:nowrap}
.hl-tbl td{padding:.45rem .5rem;border-bottom:1px solid rgba(170,100,110,.14);vertical-align:top;font-size:.9rem;overflow-wrap:anywhere}
.hl-tbl td.hl-n{color:var(--ink2);font-weight:700;font-variant-numeric:tabular-nums;white-space:nowrap}
.hl-tbl tr.hl-cl>td:first-child{border-left:4px dashed var(--im)} .hl-tbl tr.hl-cl .hl-it{color:var(--im-ink)}
.hl-tbl tr.hl-sr>td{border-top:0;padding-top:0} .hl-tbl .sug{margin:.1rem 0 .3rem}
.hl-part{display:block;font-size:.76rem;color:var(--ink2);font-weight:700;margin-bottom:.1rem}
.hl-it{font-weight:600} .hl-wh{display:flex;flex-wrap:wrap;gap:.25rem;margin-top:.2rem}
.hl-st{font-weight:700;border-radius:99px;padding:.15rem .5rem;font-size:.84rem;border:1.5px solid;max-width:8rem}
.hl-Have{background:var(--ta-bg);color:var(--ta-ink);border-color:#9fdcc3} .hl-Check{background:var(--butter);color:var(--butter-ink);border-color:#e8c34a}
.hl-Missing{background:var(--ng-bg);color:var(--ng-ink);border-color:#f3c39b} .hl-Decide{background:var(--sky);color:#1e466b;border-color:#bcdcf7}
.hl-chip{border:1px solid var(--line);background:#fff;border-radius:99px;padding:.02rem .5rem;font-size:.8rem;font-weight:700;cursor:pointer;margin:0 .2rem .2rem 0;font-family:inherit;color:var(--ink)}
.hl-chip:hover{background:var(--accent-soft)} .hl-call{width:100%;min-width:9rem;padding:.25rem .45rem;font-size:.88rem}
.hl-tbl td.hl-a{overflow-wrap:normal;white-space:nowrap;width:1%} .hl-acts{display:flex;flex-direction:column;gap:.2rem;align-items:flex-start} .hl-acts .link{white-space:nowrap}
.hl-form{display:grid;gap:.5rem;margin:.5rem 0}
.hl-form .hl-2{display:grid;grid-template-columns:repeat(auto-fit,minmax(10rem,1fr));gap:.5rem}
.hl-jump{display:flex;flex-wrap:wrap;gap:.4rem;align-items:center;margin:0 0 .8rem;font-size:.9rem;color:var(--ink2)}
.hl-key{font-size:.84rem;color:var(--ink2);margin:.45rem 0 0;max-width:none}
.hl-tbl tr.hl-gone>td{background:var(--butter);color:var(--butter-ink);font-weight:600}
.dm-undo{display:flex;flex-wrap:wrap;gap:.5rem;align-items:center;background:var(--butter);color:var(--butter-ink);border:1.5px dashed #e8c34a;border-radius:12px;padding:.4rem .7rem;margin:.5rem 0;font-weight:600}
.rn-prog{font-weight:700;margin:.4rem 0 .3rem}
.rn-bar{height:.6rem;border-radius:99px;background:rgba(255,255,255,.7);border:1px solid var(--line);overflow:hidden;max-width:28rem}
.rn-bar i{display:block;height:100%;background:linear-gradient(90deg,#55b896,#1f9d78);transition:width .3s}
.rn-list{display:grid;gap:.6rem;margin-top:.6rem}
.rn-card{background:rgba(255,255,255,.6);border:1px solid rgba(255,255,255,.9);border-radius:16px;padding:.6rem .8rem;border-left:5px solid #c9828a}
.rn-card.rn-has{border-left-color:#1f9d78}
.rn-head{display:flex;flex-wrap:wrap;gap:.3rem .5rem;align-items:center;font-size:.86rem}
.rn-text{margin:.3rem 0 .45rem;overflow-wrap:anywhere}
.rn-card textarea,.rn-focus textarea{min-height:3.4rem}
.rn-state{font-size:.8rem;color:var(--ink2);min-height:1.1rem;display:block;margin-top:.15rem}
.rn-focus .rn-text{background:rgba(255,255,255,.7);border-radius:12px;padding:.5rem .7rem}
.rn-q{font-size:.88rem;border-left:4px solid #9a8aa0;padding:.25rem .6rem;margin:.3rem 0;background:rgba(255,255,255,.6);border-radius:8px;overflow-wrap:anywhere}
@media (prefers-reduced-motion:reduce){.rn-bar i{transition:none}}
@media (max-width:700px){.dm-detail{padding:.6rem .7rem} .rn-card{padding:.55rem .6rem}}
` }));

/* ---------- small getters. Old tasks have none of this ---------- */
const holes = t => Array.isArray(t.holes) ? t.holes : [];
const items = t => (t.dmap && Array.isArray(t.dmap.items)) ? t.dmap.items : [];
const codeSet = t => new Set(items(t).map(x => x.code));
const notes = t => { if (!t.notes || typeof t.notes !== 'object') t.notes = { all: '', binder: '', rows: {} }; if (!t.notes.rows) t.notes.rows = {}; return t.notes; };
const rowNote = (t, r) => (t.notes && t.notes.rows && t.notes.rows[r.id]) || null;
const STATUS = ['Have', 'Check', 'Missing', 'Decide'];   // what is stored, sent to Claude and written to the CSV
const SLAB = { Have: 'Have', Check: 'To check', Missing: 'Missing', Decide: 'To decide' };   // what the page shows
const needsYou = x => x.status === 'Missing' || x.status === 'Decide';
const normStatus = v => { const s = String(v || '').toLowerCase(); return /have|ok|yes/.test(s) ? 'Have' : /check|maybe|verif/.test(s) ? 'Check' : /miss|no|lack/.test(s) ? 'Missing' : /decid|choice|choose/.test(s) ? 'Decide' : ''; };
const kindOf = (t, k) => ((t.dmap && t.dmap.kinds) || []).find(x => x.key === k) || { key: k, label: k || 'Other', color: 'grey' };
const COLORS = ['green', 'purple', 'yellow', 'peach', 'grey'];
const colCls = c => 'dm-c-' + (COLORS.includes(c) ? c : 'grey');
const DEFAULT_KINDS = [{ key: 'original', label: 'Original data', color: 'green' }, { key: 'derived', label: 'Made from the data', color: 'purple' }, { key: 'pictures', label: 'Pictures', color: 'yellow' }, { key: 'builds', label: 'Earlier builds', color: 'peach' }, { key: 'records', label: 'Project records', color: 'grey' }];
const citing = (t, code) => holes(t).filter(x => (x.codes || []).includes(code));
const nextN = t => holes(t).reduce((m, x) => Math.max(m, +x.n || 0), 0) + 1;
const mkHole = (o, by) => ({ id: uid('h'), n: o.n, part: String(o.part || ''), item: String(o.item || ''), status: normStatus(o.status) || 'Check', found: String(o.found || ''), next: String(o.next || ''), block: String(o.block || ''), call: String(o.call || ''), codes: Array.isArray(o.codes) ? o.codes.map(String) : [], by, at: Date.now(), basis: String(o.basis || ''), sug: null });
const mine = x => { if (x.by === 'claude') x.by = 'me'; x.acc = 0; x.at = Date.now(); };   // a hand edit makes the item yours
function normMap(o) {
  if (!o || !Array.isArray(o.items)) throw new Error('This file is not a data map. It needs an "items" list.');
  const m = { title: String(o.title || 'Data map'), lead: String(o.lead || ''), source: String(o.source || ''), kinds: Array.isArray(o.kinds) && o.kinds.length ? o.kinds.map(k => ({ key: String(k.key), label: String(k.label || k.key), color: String(k.color || 'grey') })) : clone(DEFAULT_KINDS), groups: Array.isArray(o.groups) ? o.groups.map(g => ({ id: String(g.id), name: String(g.name || g.id) })) : [], items: [] };
  for (const x of o.items) { if (!x || !x.code) continue; const it = { code: String(x.code).trim().toUpperCase(), group: String(x.group || String(x.code).trim().charAt(0)).toUpperCase(), name: String(x.name || ''), detail: String(x.detail || ''), kind: String(x.kind || ''), pick: !!x.pick, note: String(x.note || '') }; m.items.push(it); if (!m.groups.some(g => g.id === it.group)) m.groups.push({ id: it.group, name: it.group }); }
  return m;
}
function scrollTo(sel) { requestAnimationFrame(() => { const e = document.querySelector(sel); if (e) e.scrollIntoView({ block: 'start', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); }); }
/* focus: after a redraw, put the focus on the first of these that exists. Headings and status lines are made focusable just for this. */
function focusOn(...sels) { requestAnimationFrame(() => { for (const sel of sels) { const e = document.querySelector('#tab-iterate ' + sel); if (e) { if (!e.matches('a[href],button,input,select,textarea,summary')) e.tabIndex = -1; e.focus({ preventScroll: true }); return; } } }); }
function jumpTo(...sels) { for (const sel of sels) { const e = document.querySelector('#tab-iterate ' + sel); if (e) { if (!e.matches('a[href],button,input,select,textarea,summary')) e.tabIndex = -1; e.scrollIntoView({ block: 'center' }); e.focus({ preventScroll: true }); return; } } }
/* the page's own modal() gives a dialog no name and lets Tab leave it. This names it and keeps Tab inside. */
function dialog(body, name) {
  const m = body.closest('.mbox'); if (!m) return; m.setAttribute('aria-label', name);
  m.addEventListener('keydown', e => { if (e.key !== 'Tab') return; const f = [...m.querySelectorAll('a[href],button,input,select,textarea')].filter(x => !x.disabled && x.getClientRects().length); if (!f.length) return;
    const a = f[0], z = f[f.length - 1], on = document.activeElement; if (e.shiftKey && (on === a || !m.contains(on))) { e.preventDefault(); z.focus(); } else if (!e.shiftKey && (on === z || !m.contains(on))) { e.preventDefault(); a.focus(); } });
}

/* ======================= 1. the data map ======================= */
function undoStrip(t) {   // what was just removed from the map, with a way back
  const u = U.mapUndo && U.mapUndo.t === t.id ? U.mapUndo : (U.mapUndo = null); if (!u) return null;
  return h('div', { class: 'dm-undo', role: 'status' }, h('span', null, u.msg),
    h('button', { class: 'btn sm ghost', onclick: () => { u.back(); U.mapUndo = null; touch(t); render(); toast('The map is back as it was.'); focusOn('#dm-map h2'); } }, 'Put it back'),
    h('button', { class: 'link', onclick: () => { U.mapUndo = null; render(); focusOn('#dm-map h2'); } }, 'Dismiss'));
}
function mapCard(t) {
  const sd = seed();
  if (!t.dmap) return h('section', { class: 'card', id: 'dm-map' }, h('h2', null, 'Data map'), undoStrip(t),
    h('p', null, 'The data map shows the data you have, one code each. Pick what the model gets. Claude checks the task against it.'),
    h('div', { class: 'row' },
      sd ? h('button', { class: 'btn', onclick: () => { t.dmap = normMap(clone(sd.dataMap)); U.mapUndo = null; touch(t); render(); toast('Data map loaded.'); } }, 'Load the ' + sd.name + ' data map (' + sd.dataMap.items.length + ' codes)') : null,
      h('button', { class: 'btn sm ghost', onclick: () => { t.dmap = normMap({ title: 'My data map', kinds: DEFAULT_KINDS, groups: [], items: [] }); U.mapUndo = null; U.tools = true; touch(t); render(); } }, 'Start an empty map'),
      h('label', { class: 'btn sm ghost' }, 'Open a map file (.json)', pickFile('.json,application/json', async f => { t.dmap = normMap(JSON.parse(await f.text())); U.mapUndo = null; touch(t); render(); toast('Data map loaded from ' + f.name + '.'); }))));
  const m = t.dmap, picked = items(t).filter(x => x.pick);
  const box = x => { const k = kindOf(t, x.kind), n = citing(t, x.code).length;
    return h('button', { class: 'dm-code ' + colCls(k.color) + (x.pick ? ' dm-pk' : '') + (U.open === x.code ? ' dm-on' : ''), 'data-code': x.code, 'aria-expanded': U.open === x.code ? 'true' : 'false', onclick: () => { U.open = U.open === x.code ? null : x.code; render(); if (U.open) { scrollTo('#dm-detail'); focusOn('#dm-detail h3'); } } },
      h('b', null, x.code), h('span', { class: 'dm-nm' }, x.name), x.detail ? h('span', { class: 'dm-dt' }, x.detail) : null,
      (x.pick || n || x.note) ? h('span', { class: 'dm-meta' }, x.pick ? [h('span', { class: 'dm-tick', 'aria-hidden': 'true' }, '✓'), h('span', null, 'picked')] : null, n ? h('span', { class: 'dm-nh' }, n + (n > 1 ? ' holes' : ' hole')) : null, x.note ? h('span', { class: 'dm-nh' }, 'note') : null) : null); };
  return h('section', { class: 'card', id: 'dm-map' },
    h('h2', null, m.title || 'Data map'), m.lead ? h('p', { class: 'hint', style: 'margin-top:0' }, m.lead) : null, undoStrip(t),
    h('div', { class: 'dm-legend' }, (m.kinds || []).map(k => h('span', null, h('i', { class: 'dm-sw ' + colCls(k.color), 'aria-hidden': 'true' }), k.label)), h('span', null, h('i', { class: 'dm-sw dm-pk', 'aria-hidden': 'true' }), 'dark outline and a tick = picked for this task')),
    h('div', { class: 'dm-groups' }, (m.groups || []).map(g => { const xs = items(t).filter(x => x.group === g.id); return xs.length ? h('section', { class: 'dm-group', 'aria-label': 'Group ' + g.id }, h('h3', null, g.id + ' · ' + g.name), h('div', { class: 'dm-codes' }, xs.map(box))) : null; })),
    items(t).length ? null : h('p', { class: 'empty' }, 'No codes yet. Add the first one under "Change the map".'),
    detailPanel(t),
    h('p', { class: 'dm-sum', id: 'dm-sum' }, picked.length ? picked.length + ' picked: ' + picked.map(x => x.code).join(', ') : 'Nothing picked yet. Open a code, then choose "Pick for this task".'),
    mapTools(t));
}
function detailPanel(t) {
  const x = items(t).find(i => i.code === U.open); if (!x) return null; const k = kindOf(t, x.kind), hs = citing(t, x.code);
  const st = h('span', { class: 'rn-state' });
  return h('div', { class: 'dm-detail', id: 'dm-detail' },
    h('div', { class: 'row', style: 'margin:0' }, h('h3', null, x.code + ' · ' + x.name), h('span', { class: 'grow' }), h('button', { class: 'link', onclick: () => { U.open = null; render(); focusOn('.dm-code[data-code="' + x.code + '"]'); } }, 'Close')),
    h('p', { style: 'margin:.1rem 0' }, x.detail || 'No detail given.'), h('p', { class: 'hint', style: 'margin:.1rem 0 .5rem' }, 'Kind: ' + k.label + (x.pick ? '. Picked for this task.' : '. Not picked.')),
    h('div', { class: 'row' }, h('button', { class: x.pick ? 'btn sm ghost' : 'btn sm', onclick: () => { x.pick = !x.pick; touch(t); render(); } }, x.pick ? 'Remove the pick' : 'Pick for this task')),
    h('label', { for: 'dm-note', style: 'display:block;margin-top:.5rem;font-weight:600' }, 'Your note on ' + x.code),
    h('textarea', { id: 'dm-note', class: 'short', placeholder: 'What should Claude know about this one?', oninput: e => { x.note = e.target.value; touch(t); st.textContent = 'Saved'; } }, x.note || ''), st,
    h('p', { style: 'margin:.5rem 0 .2rem;font-weight:600' }, hs.length ? hs.length + (hs.length > 1 ? ' items in the hole list use ' : ' item in the hole list uses ') + x.code : 'No item in the hole list uses ' + x.code + ' yet.'),
    hs.length ? h('ul', { style: 'margin:.1rem 0 .4rem' }, hs.slice(0, 12).map(y => h('li', null, 'H' + y.n + ' · ' + SLAB[y.status] + ' · ' + y.item))) : null,
    hs.length ? h('button', { class: 'btn sm ghost', onclick: () => { U.code = x.code; render(); scrollTo('#hl-list'); focusOn('#hl-list h2'); } }, 'Show only these in the hole list') : null);
}
function mapTools(t) {
  const m = t.dmap; const f = {};
  const inp = (k, lab, ph) => h('label', null, lab, f[k] = h('input', { class: 'inp', type: 'text', placeholder: ph || '' }));
  const kindSel = h('select', { 'aria-label': 'Kind' }, (m.kinds || []).map(k => h('option', { value: k.key }, k.label)));
  const rmSel = h('select', { 'aria-label': 'Code to remove' }, items(t).map(x => h('option', { value: x.code }, x.code + ' · ' + x.name)));
  return h('details', { style: 'margin-top:.6rem', open: U.tools ? true : null, ontoggle: e => { U.tools = e.target.open; } }, h('summary', null, 'Change the map: add a code, remove one, or download it'),
    h('div', { class: 'dm-form' }, inp('group', 'Group letter', 'A'), inp('gname', 'Group name, if new', 'Global fields'), inp('code', 'Code', 'A4'), inp('name', 'Name', 'Daily fields'), inp('detail', 'Detail', 'size, source'), h('label', null, 'Kind', kindSel)),
    h('div', { class: 'row' }, h('button', { class: 'btn sm', onclick: () => {
      const code = f.code.value.trim().toUpperCase(), group = (f.group.value.trim() || code.charAt(0)).toUpperCase();
      if (!code || !f.name.value.trim()) { toast('Add a code and a name first.'); (code ? f.name : f.code).focus(); return; } if (codeSet(t).has(code)) { toast(code + ' is already on the map.'); f.code.focus(); return; }
      if (!m.groups.some(g => g.id === group)) m.groups.push({ id: group, name: f.gname.value.trim() || group });
      m.items.push({ code, group, name: f.name.value.trim(), detail: f.detail.value.trim(), kind: kindSel.value, pick: false, note: '' }); U.mapUndo = null; touch(t); render(); toast(code + ' added.'); } }, 'Add the code')),
    items(t).length ? h('div', { class: 'row' }, rmSel, h('button', { class: 'btn sm ghost danger', onclick: () => { const c = rmSel.value, old = m.items.slice(); m.items = m.items.filter(x => x.code !== c); if (U.open === c) U.open = null;
      U.mapUndo = { t: t.id, msg: c + ' removed from the map. Items that use it keep the code.', back: () => { m.items = old; } }; touch(t); render(); focusOn('#dm-map .dm-undo button'); } }, 'Remove this code')) : null,
    h('div', { class: 'row' }, h('button', { class: 'btn sm ghost', onclick: () => saveFile(stem(t) + '-data-map.json', JSON.stringify(m, null, 1)) }, 'Download the map (.json)'),
      h('button', { class: 'link', onclick: () => { const old = t.dmap; t.dmap = undefined; U.open = null; U.mapUndo = { t: t.id, msg: 'Map cleared.', back: () => { t.dmap = old; } }; touch(t); render(); focusOn('#dm-map .dm-undo button'); } }, 'Clear the map')));
}

/* ======================= 2. the hole list ======================= */
const HF = { all: () => true, need: needsYou, Missing: x => x.status === 'Missing', Check: x => x.status === 'Check', Decide: x => x.status === 'Decide', Have: x => x.status === 'Have', claude: x => x.by === 'claude' || !!x.sug };
function holesCard(t) {
  const L = holes(t), c = s => L.filter(x => x.status === s).length, sd = seed(), ran = !!t.holeRun;
  if (U.code && !L.some(x => (x.codes || []).includes(U.code))) U.code = '';
  const parts = [...new Set(L.map(x => x.part).filter(Boolean))]; if (U.part && !parts.includes(U.part)) U.part = '';
  const show = L.filter(x => (HF[U.filt] || HF.all)(x) && (!U.part || x.part === U.part) && (!U.code || (x.codes || []).includes(U.code)));
  const pill = (k, l) => h('button', { class: 'pill' + (U.filt === k ? ' on' : ''), 'aria-pressed': U.filt === k ? 'true' : 'false', onclick: () => { U.filt = k; render(); } }, l + ' ' + L.filter(HF[k]).length);
  const showAll = () => { U.filt = 'all'; U.part = ''; U.code = ''; render(); focusOn('#hl-list .hl-filters .pill'); };
  /* the item removed last keeps its place in the table as one line with "Put it back", until another one is removed */
  const g = U.gone && U.gone.t === t.id ? U.gone : (U.gone = null);
  let gi = g ? show.findIndex(x => L.indexOf(x) >= g.i) : -1; if (g && gi < 0) gi = show.length;
  const ghost = () => h('tr', { class: 'hl-gone' }, h('td', { colspan: 8 }, 'H' + g.x.n + ' removed. ', h('button', { class: 'btn sm ghost', onclick: () => { const M = holes(t).slice(); M.splice(Math.min(g.i, M.length), 0, g.x); t.holes = M; U.gone = null; touch(t); render(); toast('H' + g.x.n + ' is back.'); focusOn('tr[data-hole="' + g.x.id + '"] select'); } }, 'Put it back')));
  const body = h('tbody');
  show.forEach((x, k) => {
    if (k === gi) body.append(ghost());
    const cl = x.by === 'claude';
    body.append(h('tr', { 'data-hole': x.id, class: cl ? 'hl-cl' : '' },
      h('td', { class: 'hl-n' }, 'H' + x.n),
      h('td', null, x.part ? h('span', { class: 'hl-part' }, x.part) : null, h('span', { class: 'hl-it' }, x.item || '(no item text)'),
        (cl || x.acc || x.basis) ? h('span', { class: 'hl-wh' }, cl ? h('span', { class: 'who cl' }, SPARK + ' Claude') : x.acc ? whoChip('claude') : null, cl && x.basis ? h('span', { class: 'hint in', style: 'font-size:.78rem' }, 'from ' + x.basis) : null) : null),
      h('td', null, h('select', { class: 'hl-st hl-' + x.status, 'aria-label': 'Status of H' + x.n, onchange: e => { x.status = e.target.value; mine(x); touch(t); render(); } }, STATUS.map(s => h('option', { value: s, selected: x.status === s }, SLAB[s])))),
      h('td', null, x.found), h('td', null, x.next),
      h('td', null, (x.codes || []).map(cd => h('button', { class: 'hl-chip', title: 'Open ' + cd + ' on the map', onclick: () => { U.open = cd; render(); scrollTo(codeSet(t).has(cd) ? '#dm-detail' : '#dm-map'); focusOn('#dm-detail h3', '#dm-map h2'); } }, cd))),
      h('td', null, h('input', { class: 'inp hl-call', type: 'text', value: x.call || '', placeholder: 'What you decided', 'aria-label': 'Your call on H' + x.n, oninput: e => { x.call = e.target.value; touch(t); } })),
      h('td', { class: 'hl-a' }, h('div', { class: 'hl-acts' }, h('button', { class: 'link', 'aria-label': 'Edit H' + x.n, onclick: () => editHole(t, x) }, 'Edit'),
        h('button', { class: 'link', 'aria-label': 'Remove H' + x.n, onclick: () => { U.gone = { t: t.id, x, i: holes(t).indexOf(x) }; t.holes = holes(t).filter(y => y !== x); touch(t); render(); toast('H' + x.n + ' removed.'); focusOn('tr.hl-gone button'); } }, 'Remove')))));
    if (x.sug) body.append(h('tr', { class: 'hl-sr' + (cl ? ' hl-cl' : ''), 'data-for': x.id }, h('td', null), h('td', { colspan: 7 }, sugBox(t, x))));
  });
  if (g && gi === show.length) body.append(ghost());
  const empty = !L.length && !g, when = ran ? new Date(t.holeRun.at).toLocaleString(undefined, { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' }) : '';
  return h('section', { class: 'card', id: 'hl-list' }, h('h2', null, 'Hole list'),
    h('p', { class: 'hint', style: 'margin-top:0' }, 'What a model would need to do this task, and whether you have it.'),
    h('div', { class: 'ttiles' }, tile(c('Have'), SLAB.Have, 'good'), tile(c('Check'), SLAB.Check), tile(c('Missing'), SLAB.Missing, c('Missing') ? 'warn' : ''), tile(c('Decide'), SLAB.Decide), tile(L.length, 'Total')),
    h('p', { class: 'hl-key' }, 'Have: covered. To check: might be covered, open it to be sure. Missing: nothing covers it. To decide: your choice comes first.'),
    sd && t.holeSeed !== sd.id ? h('div', { class: 'row' }, h('button', { class: empty ? 'btn' : 'btn sm ghost', onclick: () => loadSeedHoles(t) }, 'Load the ' + sd.name + ' hole list (' + sd.holeList.items.length + ' items)')) : null,
    claudeBar('holes', ran ? 'Run Claude again' : 'Run Claude: build the hole list', askHoles, 'Claude reads the prompt, the rubric, the input files and your data map. It adds what is missing, marked ' + SPARK + '. It never changes an item you wrote. It suggests, and you accept or dismiss. This can take a minute or two.'),
    ran ? h('p', { class: 'hint hl-last' }, 'Last run ' + when + ': ' + t.holeRun.added + (t.holeRun.added === 1 ? ' item' : ' items') + ' added, ' + t.holeRun.suggested + (t.holeRun.suggested === 1 ? ' change' : ' changes') + ' suggested. ',
      L.some(HF.claude) ? h('button', { class: 'link', onclick: () => { U.filt = 'claude'; U.part = ''; U.code = ''; render(); focusOn('#hl-list .hl-filters .pill.on'); } }, 'Show them') : null) : null,
    empty ? null : h('div', { class: 'hl-filters' }, pill('all', 'All'), pill('need', 'Needs you'), pill('Missing', SLAB.Missing), pill('Check', SLAB.Check), pill('Decide', SLAB.Decide), pill('Have', SLAB.Have), pill('claude', SPARK + ' Claude’s suggestions'),
      parts.length > 1 ? h('select', { 'aria-label': 'Part of the project', onchange: e => { U.part = e.target.value; render(); } }, h('option', { value: '' }, 'Every part of the project'), parts.map(p => h('option', { value: p, selected: U.part === p }, p))) : null,
      U.code ? h('span', { class: 'pill on', style: 'cursor:default' }, 'Only items that use ' + U.code) : null, U.code ? h('button', { class: 'link', onclick: () => { U.code = ''; render(); } }, 'Show all codes') : null),
    empty ? null : h('div', { class: 'tablewrap' }, h('table', { class: 'hl-tbl' }, h('thead', null, h('tr', null, ['#', 'Item', 'Status', 'What was found', 'Next step', 'Map codes', 'Your call', ''].map(x => h('th', null, x || h('span', { class: 'sr' }, 'Actions'))))), body)),
    !empty && !show.length ? h('p', { class: 'empty' }, U.filt === 'need' && !U.part && !U.code ? 'Nothing needs you here. Every item is Have or To check. ' : 'Nothing matches this filter. ', h('button', { class: 'link', onclick: showAll }, 'Show all items')) : null,
    L.some(x => x.basis) ? h('p', { class: 'hl-key' }, 'S12 is sentence 12 of the prompt. R35 is rubric row 35. Q4 is quality note 4.') : null,
    h('div', { class: 'row' }, h('button', { class: 'btn sm ghost hl-add', onclick: () => { const x = mkHole({ n: nextN(t), status: 'Check' }, 'me'); t.holes = holes(t).concat(x); touch(t); editHole(t, x, true); } }, 'Add an item'),
      empty ? null : [h('span', { class: 'grow' }), h('button', { class: 'btn sm ghost', onclick: () => saveFile(stem(t) + '-hole-list.csv', holeTable(t).map(a => a.map(csvCell).join(',')).join('\n') + '\n') }, 'Download the hole list (.csv)'),
        h('button', { class: 'btn sm ghost', onclick: () => copy(holeTable(t).map(a => a.map(v => String(v == null ? '' : v).replace(/[\t\r\n]+/g, ' ')).join('\t')).join('\n'), 'Copied. Paste it into your sheet.') }, 'Copy for a sheet')]));
}
/* the file keeps the Sheet's own column names and the short status words, so a paste into the owner's Sheet lines up */
const HCOLS = ['#', 'Part of the project', 'Item the model would need', 'Status', 'What I found', 'Next step', 'Block', 'Your call', 'Map codes'];
const holeTable = t => [HCOLS, ...holes(t).map(x => [x.n, x.part, x.item, x.status, x.found, x.next, x.block, x.call, (x.codes || []).join(', ')])];
function sugBox(t, x) {
  const s = x.sug;
  return h('div', { class: 'sug' }, h('div', { class: 'sh' }, SPARK + ' Claude suggests' + (s.status && s.status !== x.status ? ': ' + SLAB[x.status] + ' → ' + SLAB[s.status] : ' a change to H' + x.n)),
    s.found && s.found !== x.found ? h('div', { class: 'sb' }, 'What was found: ' + s.found) : null, s.next && s.next !== x.next ? h('div', { class: 'sb' }, 'Next step: ' + s.next) : null,
    (s.codes || []).length ? h('div', { class: 'sw' }, 'Map codes: ' + s.codes.join(', ')) : null, s.why ? h('div', { class: 'sw' }, 'Why: ' + s.why) : null,
    h('div', { class: 'row', style: 'margin-top:.3rem' }, h('button', { class: 'btn sm', onclick: () => { if (s.status) x.status = s.status; if (s.found) x.found = s.found; if (s.next) x.next = s.next; if ((s.codes || []).length) x.codes = s.codes.slice(); if (x.by !== 'claude') x.acc = Date.now(); x.sug = null; x.at = Date.now(); touch(t); render(); toast('H' + x.n + ' updated with Claude’s suggestion.'); } }, 'Accept'),
      h('button', { class: 'btn sm ghost', onclick: () => { x.sug = null; touch(t); render(); } }, 'Dismiss')));
}
function editHole(t, x, fresh) {
  const f = {}; const inp = (k, lab, ta) => h('label', null, lab, f[k] = ta ? h('textarea', { class: 'short' }, x[k] || '') : h('input', { class: 'inp', type: 'text', value: k === 'codes' ? (x.codes || []).join(', ') : (x[k] || '') }));
  const sel = h('select', { 'aria-label': 'Status' }, STATUS.map(s => h('option', { value: s, selected: x.status === s }, SLAB[s])));
  const back = () => focusOn('tr[data-hole="' + x.id + '"] .hl-acts button', '#hl-list .hl-add');   // the focus goes back to the row's Edit link, or to "Add an item" when a new item was dropped
  let close; const done = () => { close(); render(); back(); };
  const body = h('div', null, h('h3', null, fresh ? 'New item, H' + x.n : 'Edit H' + x.n), x.by === 'claude' ? h('p', { class: 'hint' }, 'This item came from Claude. Once you save it, it is yours.') : null,
    h('div', { class: 'hl-form' }, inp('item', 'Item the model would need'), h('div', { class: 'hl-2' }, inp('part', 'Part of the project'), h('label', null, 'Status', sel), inp('block', 'Block (from the README plan)')), inp('found', 'What was found', true), inp('next', 'Next step', true), inp('codes', 'Map codes, separated by commas')),
    h('div', { class: 'mrow' }, h('button', { class: 'btn ghost', onclick: () => { if (fresh && !x.item) t.holes = holes(t).filter(y => y !== x); touch(t); done(); } }, 'Cancel'),
      h('button', { class: 'btn', onclick: () => { const v = f.item.value.trim(); if (!v) { toast('Add the item first: what would the model need?'); f.item.focus(); return; } Object.assign(x, { item: v, part: f.part.value.trim(), status: sel.value, block: f.block.value.trim(), found: f.found.value.trim(), next: f.next.value.trim(), codes: f.codes.value.split(/[,;\s]+/).map(s => s.trim().toUpperCase()).filter(Boolean) }); mine(x); touch(t); done(); } }, 'Save item')));
  close = modal(body, { wide: true, onClose: () => { if (fresh && !x.item) { t.holes = holes(t).filter(y => y !== x); touch(t); } render(); back(); } });
  dialog(body, fresh ? 'New item, H' + x.n : 'Edit H' + x.n);
  requestAnimationFrame(() => f.item.focus());
}
function loadSeedHoles(t) {
  const sd = seed(); if (!sd) return; const L = holes(t), clash = L.some(x => sd.holeList.items.some(s => s.n === x.n)), off = clash ? nextN(t) - 1 : 0;
  t.holes = L.concat(sd.holeList.items.map(s => { const x = mkHole(s, 'seed'); x.status = s.status; x.n = s.n + off; x.codes = []; return x; }));
  t.holeSeed = sd.id; touch(t); render(); toast(sd.holeList.items.length + ' items loaded from the ' + sd.name + ' hole list.');
}
const askHoles = () => run('holes', (t, N) => ['You are helping a benchmark author check that a task can really be done with the data they have.', STRAT, '', ctx(t, N), '',
  'Build the hole list. List each thing a model would need to complete this task as the prompt and the rubric describe it: input data, files the prompt or a rubric row names, facts or definitions the prompt leaves open, reference pictures a grader needs. Give each one a status. "Have": an input file or a data-map code covers it, and you name the code. "Check": something on the map or in the inputs might cover it and someone has to open it to be sure. "Missing": nothing listed covers it. "Decide": the author has to make a choice before it can be settled. Use only what is written above. Never invent a file, a variable name or a data value. Prefer the map codes marked PICKED. When your item is one already on the list, use its H number, and return it only if you would change its status, finding or next step. Up to 40 items, most important first.',
  'Reply with only a JSON array. Each item: {"h":<its H number, or 0 for a new item>,"part":"<part of the project, a few words>","item":"<the thing needed, max 14 words>","status":"Have|Check|Missing|Decide","found":"<what you found, max 30 words>","next":"<one next action, max 20 words>","codes":["A1"],"basis":"<like S12, R35, Q4>","why":"<max 20 words, only when you change an item already on the list>"}'].join(NL),
  (t, ans) => {
    const L = holes(t).slice(), codes = codeSet(t); let added = 0, sugd = 0;
    for (const a of (Array.isArray(ans) ? ans : []).slice(0, 40)) {
      if (!a || typeof a !== 'object') continue;
      const status = normStatus(a.status) || 'Check', cds = [...new Set((Array.isArray(a.codes) ? a.codes : []).map(c => String(c).trim().toUpperCase()).filter(c => codes.has(c)))];
      const found = String(a.found || '').trim(), next = String(a.next || '').trim(), item = String(a.item || '').trim(), hn = parseInt(a.h, 10) || 0;
      let x = hn > 0 ? L.find(y => +y.n === hn) : null;
      if (!x && item) { const ts = tokset(item); x = L.find(y => jaccard(tokset(y.item), ts) >= 0.6) || null; }
      if (x) { if (status !== x.status || (found && found !== x.found) || (next && next !== x.next)) { x.sug = { status, found, next, codes: cds, why: String(a.why || '').trim(), at: Date.now() }; sugd++; } continue; }
      if (!item) continue;
      const nx = mkHole({ n: L.reduce((m, y) => Math.max(m, +y.n || 0), 0) + 1, part: a.part, item, status, found, next, codes: cds, basis: a.basis }, 'claude'); L.push(nx); added++;
    }
    t.holes = L; t.holeRun = { at: Date.now(), added, suggested: sugd };
    return added || sugd ? 'Claude added ' + added + (added === 1 ? ' item' : ' items') + ' and suggests changes to ' + sugd + '. Nothing you wrote was changed.' : 'Claude found nothing new.';
  }, { modelTier: 'complex' });

function stepHoles(t) {
  const n = holes(t).length;
  return [h('nav', { class: 'hl-jump', 'aria-label': 'On this step' }, h('span', null, 'On this step:'),
      h('button', { class: 'btn sm ghost', onclick: () => jumpTo('#dm-map h2') }, 'Data map'),
      h('button', { class: 'btn sm ghost', onclick: () => jumpTo('#hl-list h2') }, 'Hole list' + (n ? ' (' + n + ')' : '')),
      h('button', { class: 'btn sm ghost', onclick: () => jumpTo('#hl-list button.clb', '#hl-list .manual button', '#hl-list .working') }, 'Run Claude')),
    mapCard(t), holesCard(t),
    h('div', { class: 'row' }, h('span', { class: 'grow' }), h('button', { class: 'btn', onclick: () => go(hasBinder() ? 'binder' : 'notes') }, hasBinder() ? 'Next: the binder review' : 'Next: row notes'))];
}

/* ======================= 3. row notes ======================= */
const NF = { all: () => true, lost: r => !!(r.res && r.o && +r.o.pts > 0 && (+r.res.got || 0) < +r.o.pts),   /* the same count as step 2: a row worth points that did not earn them all */ contested: r => r.tri === 'contested', none: (r, t) => !rowNote(t, r), has: (r, t) => !!rowNote(t, r) };
const noteCount = t => act(t).filter(r => rowNote(t, r)).length;
const lostRows = t => act(t).filter(r => NF.lost(r));
/* progress is counted over the rows that lost points: those are the ones that need a decision. A task with no results yet counts every row. */
const prog = t => { const n = noteCount(t), L = lostRows(t), k = L.filter(r => rowNote(t, r)).length; return { n, of: L.length || act(t).length, k: L.length ? k : n, text: (L.length ? k + ' of the ' + L.length + ' rows that lost points have a note. ' : '') + n + (n === 1 ? ' note' : ' notes') + ' in all.' }; };
const saveTimers = {};
function saveNote(t, r, v, stateEl) {
  clearTimeout(saveTimers[r.id]); if (stateEl) stateEl.textContent = 'Saving…';
  saveTimers[r.id] = setTimeout(() => {
    const n = notes(t); if (v.trim()) n.rows[r.id] = { text: v, at: Date.now(), round: t.round }; else delete n.rows[r.id];
    touch(t); if (stateEl) stateEl.textContent = v.trim() ? 'Saved' : 'Note removed'; progress(t);
    const card = stateEl && stateEl.closest('.rn-card'); if (card) card.classList.toggle('rn-has', !!v.trim());
  }, 350);
}
function progress(t) {   // updates the counters in place, so typing never loses focus
  const g = prog(t), n = g.n, p = document.getElementById('rn-prog'), b = document.getElementById('rn-bar');
  if (p) p.textContent = g.text;
  if (b) { b.setAttribute('aria-valuenow', g.k); const i = b.firstChild; if (i) i.style.width = (g.of ? Math.round(g.k / g.of * 100) : 0) + '%'; }
  for (const pl of document.querySelectorAll('#tab-iterate .pill[data-nf]')) pl.textContent = pl.dataset.lab + ' ' + act(t).filter(r => NF[pl.dataset.nf](r, t)).length;
  const hi = document.querySelector('#rn-claude .hint.in'); if (hi) hi.textContent = n || ((t.notes || {}).all || '').trim() ? NOTE_HINT : NO_NOTE;
  for (const btn of document.querySelectorAll('#tab-iterate nav.tsteps button')) if (/Row notes/.test(btn.textContent)) { const tn = btn.querySelectorAll('.tnum'); let bd = tn.length > 1 ? tn[tn.length - 1] : null; if (!bd && n) { bd = h('span', { class: 'tnum', style: 'background:var(--butter);color:var(--butter-ink)', title: 'Rows with a note' }); btn.append(bd); } if (bd) { bd.textContent = n || ''; bd.hidden = !n; } }
}
const resChip = r => h('span', { class: 'hit ' + (r.res ? r.res.hit : 'none') }, r.res ? HITLAB[r.res.hit] + ', ' + r.res.got + ' of ' + r.o.pts + ' pts' : r.o ? 'No result' : 'New row, not graded');
function rowHead(t, r) { const nt = rowNote(t, r); return h('div', { class: 'rn-head' }, h('b', null, rowNo(t, r)), resChip(r), r.type ? h('span', { class: 'who mute' }, r.type) : null, r.tri ? h('span', { class: r.triBy === 'claude' ? 'who cl' : 'who mute' }, (r.triBy === 'claude' ? SPARK + ' ' : '') + TRI[r.tri]) : null, nt && nt.round != null && nt.round !== t.round ? h('span', { class: 'hint in' }, 'written in round ' + nt.round) : null); }
function noteBox(t, r, id) {
  const st = h('span', { class: 'rn-state', 'aria-live': 'polite' }); const nt = rowNote(t, r);
  return [h('label', { class: 'sr', for: id }, 'Note on ' + rowNo(t, r)), h('textarea', { id, class: 'short rn-ta', 'data-row': r.id, placeholder: 'What should Claude do with this row?', oninput: e => saveNote(t, r, e.target.value, st) }, nt ? nt.text : ''), st];
}
const NOTE_HINT = 'Claude turns each note into a suggestion. They wait on the Rubric step. Nothing changes until you accept one.', NO_NOTE = 'Write at least one note first.';
const nList = t => act(t).filter(r => (NF[U.nf] || NF.all)(r, t));
function stepNotes(t) {
  if (!t.rows.length) return h('section', { class: 'card' }, h('h2', null, 'No rubric yet'), h('p', null, 'Row notes need a rubric. Add it on step 1.'), h('div', { class: 'row' }, h('button', { class: 'btn', onclick: () => go('round') }, 'Go to step 1')));
  const n = notes(t), rows = act(t), cnt = noteCount(t), show = nList(t), anyNote = cnt > 0 || !!(n.all || '').trim(), pg = prog(t);
  const pill = (k, l) => h('button', { class: 'pill' + (U.nf === k ? ' on' : ''), 'data-nf': k, 'data-lab': l, 'aria-pressed': U.nf === k ? 'true' : 'false', onclick: () => { U.nf = k; render(); } }, l + ' ' + rows.filter(r => NF[k](r, t)).length);
  const nR = openSugs(t, 'rubric').length, sd = seed();
  const top = h('section', { class: 'card' }, h('h2', null, 'Row notes'),
    h('p', { style: 'margin-top:0' }, 'Write a note on any rubric row you want changed. You do not need one on every row. Claude reads your notes with every request.'),
    h('p', { class: 'rn-prog', id: 'rn-prog' }, pg.text),
    h('div', { class: 'rn-bar', id: 'rn-bar', role: 'progressbar', 'aria-label': 'Rows that lost points and have a note', 'aria-valuemin': 0, 'aria-valuemax': pg.of, 'aria-valuenow': pg.k }, h('i', { style: 'width:' + (pg.of ? Math.round(pg.k / pg.of * 100) : 0) + '%' })),
    h('div', { class: 'row' }, h('button', { class: 'btn sm', onclick: () => nextEmpty(t) }, 'Next row without a note'), h('button', { class: 'btn sm ghost rn-go', onclick: () => focusView(t) }, 'Go row by row'), h('button', { class: 'btn sm ghost', onclick: () => copy(allNotes(t), 'All notes copied.') }, 'Copy all notes')),
    h('label', { for: 'rn-all', style: 'display:block;margin-top:.7rem;font-weight:600' }, 'Note for the whole rubric'),
    h('textarea', { id: 'rn-all', class: 'short', placeholder: 'Applies to every row', oninput: e => { notes(t).all = e.target.value; touch(t); progress(t); } }, n.all || ''),
    hasBinder() && !(n.binder || '').trim() ? h('p', { class: 'hint', style: 'margin-top:.6rem' }, 'Your notes on the binder\u2019s pictures are on the Binder review step. Claude reads them from there. ', h('button', { class: 'link', onclick: () => go('binder') }, 'Go to the Binder review step')) :
    h('details', { style: 'margin-top:.6rem', open: (n.binder || '').trim() ? true : null }, h('summary', null, 'Notes on the reference pictures'),
      h('p', { class: 'hint' }, 'Paste what "Copy all notes" gave you on your Binder Review page. Claude reads it with the rest.', sd && sd.binderReview ? [' ', h('a', { href: sd.binderReview, target: '_blank', rel: 'noopener' }, 'Open the Binder Review page')] : null),
      h('label', { class: 'sr', for: 'rn-binder' }, 'Notes on the reference pictures'),
      h('textarea', { id: 'rn-binder', class: 'short', oninput: e => { notes(t).binder = e.target.value; touch(t); } }, n.binder || '')),
    h('div', { id: 'rn-claude' }, claudeBar('notes', 'Run Claude on my notes', askNotes, anyNote ? NOTE_HINT : NO_NOTE)),
    nR ? h('div', { class: 'tip' }, nR + (nR > 1 ? ' suggestions from Claude are' : ' suggestion from Claude is') + ' waiting on the Rubric step. ', h('button', { class: 'btn sm', onclick: () => go('rubric') }, 'Go to the Rubric step')) : null);
  const list = h('section', { class: 'card' }, h('div', { class: 'row', style: 'margin-top:0' }, h('h2', { style: 'margin:0' }, 'Row by row'), h('span', { class: 'grow' }), pill('all', 'All'), pill('lost', 'Lost points'), pill('contested', 'Contested'), pill('none', 'No note yet'), pill('has', 'Has a note')),
    h('div', { class: 'rn-list' }, show.map(r => h('div', { class: 'rn-card' + (rowNote(t, r) ? ' rn-has' : ''), 'data-row': r.id }, rowHead(t, r), h('p', { class: 'rn-text' }, r.text), noteBox(t, r, 'rn-' + r.id)))),
    show.length ? null : h('p', { class: 'empty' }, 'No rows match this filter. ', h('button', { class: 'link', onclick: () => { U.nf = 'all'; render(); focusOn('.pill[data-nf="all"]'); } }, 'Show all rows')));
  return [top, list, h('div', { class: 'row' }, h('span', { class: 'grow' }), h('button', { class: 'btn', onclick: () => go('prompt') }, 'Next: the prompt'))];
}
function nextEmpty(t) {
  const L = nList(t), a = document.activeElement, at = a && a.dataset && a.dataset.row ? L.findIndex(r => r.id === a.dataset.row) : -1;
  let r = L.slice(at + 1).find(x => !rowNote(t, x)) || L.find(x => !rowNote(t, x));
  if (!r) { r = act(t).find(x => !rowNote(t, x)); if (!r) { toast('Every row has a note.'); return; } U.nf = 'all'; render(); }
  requestAnimationFrame(() => { const ta = document.getElementById('rn-' + r.id); if (ta) { ta.scrollIntoView({ block: 'center' }); ta.focus(); } });
}
function allNotes(t) {
  const n = notes(t), L = []; if ((n.all || '').trim()) L.push('Whole rubric: ' + n.all.trim(), '');
  act(t).forEach(r => { const x = rowNote(t, r); if (x) L.push(rowNo(t, r) + ': ' + r.text, 'Note: ' + x.text.trim(), ''); });
  if ((n.binder || '').trim()) L.push('Reference pictures:', n.binder.trim());
  return L.join(NL).trim() || 'No notes yet.';
}
function focusView(t) {
  const L = nList(t).length ? nList(t) : act(t); if (!L.length) return; let i = Math.max(0, L.findIndex(r => !rowNote(t, r)));
  const wrap = h('div', { class: 'rn-focus' }); let close;
  const draw = () => {
    const r = L[i], qs = (t.quality || []).filter(q => (q.rows || []).includes(r.id)), id = 'rnf-' + r.id;
    wrap.replaceChildren(...[h('div', { class: 'row', style: 'margin:0' }, h('h3', { style: 'margin:0' }, 'Row notes'), h('span', { class: 'grow' }), h('b', null, (i + 1) + ' of ' + L.length)),
      rowHead(t, r), h('p', { class: 'rn-text' }, r.text),
      qs.length ? [h('p', { style: 'margin:.3rem 0 0;font-weight:600' }, 'Quality notes on this row'), qs.map(q => h('div', { class: 'rn-q' }, '[' + q.sev + '] ' + q.issue))] : null,
      noteBox(t, r, id),
      h('p', { class: 'hint' }, 'Ctrl+Enter goes to the next row. On a Mac: Command+Return.'),
      h('div', { class: 'mrow' }, h('button', { class: 'btn ghost', disabled: i === 0, onclick: () => { i--; draw(); } }, 'Previous row'), h('button', { class: 'btn ghost', onclick: () => { close(); render(); focusOn('.rn-go'); } }, 'Close'), h('button', { class: 'btn', disabled: i === L.length - 1, onclick: () => { i++; draw(); } }, 'Next row'))].flat(Infinity).filter(Boolean));
    const ta = wrap.querySelector('textarea'); ta.addEventListener('keydown', e => { if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); if (i < L.length - 1) { i++; draw(); } } }); ta.focus();
  };
  close = modal(wrap, { wide: true, onClose: () => { render(); focusOn('.rn-go'); } }); dialog(wrap, 'Row notes, row by row'); draw();
}
const askNotes = () => { const t = cur(); if (t && !noteCount(t) && !((t.notes || {}).all || '').trim()) { toast('Write at least one note first.'); return; }
  return run('notes', (t, N) => ['You are helping a benchmark author revise a grading rubric between grading rounds.', STRAT, '', HOUSE, '', ctx(t, N), '',
    'The author wrote notes on rubric rows saying what they want done. Turn the notes into concrete rubric changes, one or more per note. Follow each note even where you would have chosen differently, unless it asks for something unfair to the model, in which case say so in "why" and suggest the nearest fair change. The whole-rubric note applies to every row. Do not suggest changes to rows that have no note unless the whole-rubric note asks for it.',
    'Reply with only a JSON array. Each item: {"op":"rewrite|drop|points|add","r":<row number, 0 for add>,"text":"<full row text for rewrite and add>","points":<number>,"type":"Explicit|Implicit|Taste","tags":"<short tags for add>","why":"<max 30 words>","basis":"<like your note on R12>","expect":"pass|fail|unsure"}'].join(NL),
    (t, ans, N) => { const before = openSugs(t, 'rubric').length; rubricApply(t, ans, N); const k = openSugs(t, 'rubric').length - before; return k ? k + (k > 1 ? ' suggestions from Claude are' : ' suggestion from Claude is') + ' waiting on the Rubric step.' : 'Claude had no new suggestions.'; }, { modelTier: 'complex' }); };

/* ======================= what every Claude request reads ======================= */
const cap = s => ' ' + clip(String(s).replace(/\s+/g, ' ').trim(), 299);   // one line of context: indented, at most 300 characters
I.ext.ctx.push(t => {   // the data map
  const xs = items(t); if (!xs.length) return null;
  return ['DATA THE AUTHOR HAS ON HAND, by code. PICKED marks what the author plans to give the model:', ...xs.slice(0, 80).map(x => cap('' + x.code + (x.pick ? ' PICKED' : '') + ' (' + kindOf(t, x.kind).label.toLowerCase() + ') ' + x.name + (x.detail ? ': ' + x.detail : '') + ((x.note || '').trim() ? ' | the author’s note: ' + x.note : '')))];
});
I.ext.ctx.push(t => {   // the hole list
  const L = holes(t); if (!L.length) return null; const left = L.filter(x => x.status === 'Have' && !(x.call || '').trim()), use = L.filter(x => !left.includes(x));
  return ['HOLE LIST, what a model would need and whether the author has it.' + (left.length ? ' ' + left.length + (left.length > 1 ? ' items are' : ' item is') + ' Have and ' + (left.length > 1 ? 'are' : 'is') + ' left out unless they carry a note:' : ''),
    ...use.slice(0, 80).map(x => cap('H' + x.n + ' [' + x.status + '] ' + x.item + (x.part ? ' (' + x.part + ')' : '') + (x.found ? ' | found: ' + x.found : '') + (x.next ? ' | next: ' + x.next : '') + ((x.codes || []).length ? ' | codes: ' + x.codes.join(', ') : '') + ((x.call || '').trim() ? ' | THE AUTHOR’S CALL: ' + x.call : '')))];
});
I.ext.ctx.push((t, N) => {   // the author's notes. Row notes map to R numbers through N.rows, the rows the request was built from
  const n = t.notes; if (!n) return null; const L = [], rows = [];
  (N.rows || []).forEach((r, i) => { const x = n.rows && n.rows[r.id]; if (x && (x.text || '').trim()) rows.push(cap('R' + (i + 1) + ': ' + x.text)); });
  if ((n.all || '').trim() || rows.length) L.push('THE AUTHOR’S NOTES ON RUBRIC ROWS (follow them):', ...((n.all || '').trim() ? [cap('Whole rubric: ' + n.all)] : []), ...rows);
  if ((n.binder || '').trim()) L.push(...(L.length ? [''] : []), 'THE AUTHOR’S NOTES ON THE REFERENCE PICTURES:', clip(n.binder.trim(), 6000));
  return L.length ? L : null;
});

/* ======================= the two steps ======================= */
I.ext.steps.push({ key: 'holes', label: 'Data map and holes', after: 'outs', render: stepHoles, badgeTitle: 'Items missing or waiting for your decision', badge: t => { const k = holes(t).filter(x => x.status === 'Missing' || x.status === 'Decide').length; return k || ''; } });
I.ext.steps.push({ key: 'notes', label: 'Row notes', after: 'holes', render: stepNotes, badgeTitle: 'Rows with a note', badge: t => noteCount(t) || '' });
window.__iterateHoles = { askHoles, askNotes, holeTable, U };
})();
