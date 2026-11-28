/* Rubric Garden: the Expert intake tab. Loaded by index.html, which supplies the projects, the library and the account store it uses. */
(function () {
'use strict';
document.head.append(Object.assign(document.createElement('style'), { textContent: `
.ipipe{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:.6rem;margin-bottom:1rem}
.istat{background:var(--glass-hi);border:var(--edge);border-radius:18px;padding:.6rem .8rem;box-shadow:var(--lift)} .istat b{display:block;font-family:var(--display);font-size:1.6rem;line-height:1.1;font-variant-numeric:tabular-nums}
.isubs{display:grid;grid-template-columns:repeat(auto-fill,minmax(17rem,1fr));gap:.7rem;margin-top:.8rem}
.isub{display:flex;flex-direction:column;align-items:flex-start;gap:.3rem;text-align:left;border:1px solid rgba(255,255,255,.85);background:rgba(255,255,255,.56);border-radius:20px;padding:.75rem .9rem;cursor:pointer;box-shadow:var(--lift)} .isub:hover{background:rgba(255,255,255,.85)}
.isub b{font-family:var(--display);font-size:1.05rem;overflow-wrap:anywhere} .isub span.f{font-size:.84rem;color:var(--ink2)}
.st-done{background:var(--gold);color:#fff}
.isteps{display:flex;gap:.3rem;overflow-x:auto;padding:.2rem;margin-bottom:1rem}
.isteps button{flex:none;display:flex;align-items:center;gap:.45rem;border:1px solid transparent;background:none;border-radius:99px;padding:.4rem .95rem;cursor:pointer;font-family:var(--display);font-weight:500;color:var(--ink2);white-space:nowrap;transition:background .25s}
.isteps button:hover{background:rgba(255,255,255,.5)} .isteps button.on{background:var(--glass-hi);border-color:rgba(255,255,255,.92);color:var(--accent-deep);box-shadow:var(--lift)}
.inum{display:inline-grid;place-items:center;width:1.5rem;height:1.5rem;border-radius:50%;background:rgba(183,110,121,.18);font-size:.82rem;font-weight:700} .on .inum{background:var(--gold);color:#fff} .inum.ok{background:#1f9d78;color:#fff} .inum.bad{background:#c9641c;color:#fff}
.istep>.card,.istep>.grid2{margin-bottom:1rem} .istep{animation:tabIn .35s cubic-bezier(.22,.8,.3,1) backwards}
.itiles{display:grid;grid-template-columns:repeat(auto-fit,minmax(8.5rem,1fr));gap:.6rem;margin:.6rem 0}
.itile{background:rgba(255,255,255,.56);border:1px solid rgba(255,255,255,.85);border-radius:16px;padding:.5rem .7rem} .itile b{display:block;font-family:var(--display);font-size:1.45rem;line-height:1.15;font-variant-numeric:tabular-nums} .itile span{font-size:.82rem;color:var(--ink2)} .itile.warn{background:var(--ng-bg)} .itile.warn b{color:var(--ng-ink)}
.isent{padding:.35rem .1rem;border-bottom:1px solid rgba(170,100,110,.14);overflow-wrap:anywhere} .isent .num{color:var(--ink2);font-size:.8rem;font-variant-numeric:tabular-nums;margin-right:.5rem}
.iflag{display:inline-block;font-size:.76rem;border-radius:99px;padding:.05rem .55rem;background:var(--ng-bg);color:var(--ng-ink);margin:.1rem .25rem .1rem 0} .iflag.info{background:var(--im-bg);color:var(--im-ink)}
.ichip{display:inline-block;font-size:.76rem;font-weight:700;border-radius:99px;padding:.1rem .6rem;white-space:nowrap;background:rgba(255,255,255,.7);color:var(--ink2)}
.ichk{display:flex;gap:.55rem;align-items:flex-start;padding:.3rem 0;cursor:pointer} .ichk input{width:1.15rem;height:1.15rem;margin-top:.2rem;accent-color:var(--accent);flex:none}
.ilab{font-size:.88rem;color:var(--ink2);display:grid;gap:.2rem}
.iai{display:flex;gap:.6rem;align-items:flex-start;background:rgba(255,255,255,.56);border:1px solid rgba(255,255,255,.85);border-left:6px solid var(--im);border-radius:14px;padding:.5rem .7rem;margin-top:.5rem;overflow-wrap:anywhere} .iai.high{border-left-color:#c9641c} .iai q{display:block;font-size:.86rem;color:var(--ink2);margin-top:.15rem} .iai small{display:block;color:var(--ta-ink);margin-top:.15rem}
.card.iverdict{background:linear-gradient(135deg,rgba(236,231,255,.66),rgba(255,255,255,.4))}
.btn.yes{background:var(--ta-bg);color:var(--ta-ink);border-color:#9fdcc3;text-shadow:none;box-shadow:var(--lift)} .btn.no{background:var(--ng-bg);color:var(--ng-ink);border-color:#f3c39b;text-shadow:none;box-shadow:var(--lift)} .btn.yes.on{background:#1f9d78;color:#fff} .btn.no.on{background:#c9641c;color:#fff}
.itw{overflow-x:auto;border-radius:18px;background:var(--glass-hi);border:var(--edge);margin-top:.6rem}
.itw table{border-collapse:collapse;width:100%;min-width:40rem} .itw th{text-align:left;font-family:var(--display);font-weight:500;font-size:.88rem;color:var(--ink2);padding:.5rem .6rem;border-bottom:1px solid var(--line)}
.itw td{padding:.4rem .6rem;border-bottom:1px solid rgba(170,100,110,.14);vertical-align:top} .itw td.num{color:var(--ink2);font-variant-numeric:tabular-nums;width:3rem}
.itw td textarea{min-height:2.2rem;border-color:transparent;background:transparent;padding:.15rem .35rem;resize:none;overflow:hidden;field-sizing:content;box-shadow:none} .itw td textarea:hover,.itw td textarea:focus{border-color:var(--line);background:#fff}
.itw td .inp{padding:.15rem .45rem;font-size:.9rem} .itw td .t{width:7.5rem} .itw td .p{width:4rem;text-align:center}
.ibar{display:grid;grid-template-columns:5.5rem minmax(0,1fr) 2.6rem;gap:.5rem;align-items:center;font-size:.88rem;margin:.2rem 0} .ibar span:nth-child(2){background:rgba(170,100,110,.14);border-radius:99px;overflow:hidden} .ibar i{display:block;height:.6rem;border-radius:99px} .ibar span:last-child{text-align:right;font-variant-numeric:tabular-nums}
pre.ifb{white-space:pre-wrap;overflow-wrap:anywhere;font-family:var(--body);font-size:.92rem;background:rgba(255,255,255,.6);border:1px solid rgba(255,255,255,.85);border-radius:14px;padding:.7rem .9rem;max-height:22rem;overflow:auto;margin:.5rem 0 0}
#tab-intake>.card,#tab-intake>.ipipe{margin-bottom:1rem}
/* your marks on an expert's sentences. They sit on top of the text and never change it */
.msent{display:grid;grid-template-columns:2.2rem minmax(0,1fr);gap:.15rem .5rem;align-items:start;padding:.4rem .2rem;border-bottom:1px solid rgba(170,100,110,.14)} .msent .num{color:var(--ink2);font-size:.8rem;font-variant-numeric:tabular-nums;padding-top:.2rem}
.msent .mt{overflow-wrap:anywhere} .msent .mt.hl span.tx{background:#ffe98a;border-radius:4px;padding:.05em .1em;-webkit-box-decoration-break:clone;box-decoration-break:clone} .msent .mt.st span.tx{text-decoration:line-through;text-decoration-thickness:2px;text-decoration-color:#9b1c1c;color:var(--ink2)}
.msent.qr{background:repeating-linear-gradient(135deg,rgba(255,233,216,.75) 0 10px,rgba(255,243,232,.75) 10px 20px);border-left:5px dashed var(--ng);border-radius:8px;padding-left:.5rem} .msent.qr .mt span.tx{color:#7a5a45}
.mtools{grid-column:2;display:flex;gap:.2rem;flex-wrap:wrap} .mtools button{border:1px solid rgba(170,100,110,.3);background:rgba(255,255,255,.7);border-radius:99px;padding:.02rem .55rem;font-size:.76rem;font-weight:700;color:var(--ink2);cursor:pointer;white-space:nowrap} .mtools button:hover{background:#fff}
.mtools button[aria-pressed=true]{color:#fff;border-color:transparent} .mtools .b-hl[aria-pressed=true]{background:#b8860b} .mtools .b-st[aria-pressed=true]{background:#9b1c1c} .mtools .b-cm[aria-pressed=true]{background:var(--im)} .mtools .b-qr[aria-pressed=true]{background:#c9641c}
.mnote{grid-column:2;display:flex;gap:.4rem;align-items:center} .mnote .inp{flex:1 1 auto;font-size:.9rem;padding:.2rem .6rem}
.itw td .inp.tby{border:1px dashed var(--im);background:var(--im-bg);color:var(--im-ink)} .tbyn{font-size:.76rem;color:var(--im-ink);margin-top:.15rem;max-width:16rem;line-height:1.3}
.msent.ct{outline:2px dashed var(--im);outline-offset:-2px;border-radius:8px;background:var(--im-bg)} .iflag.cl{background:var(--im-bg);color:var(--im-ink);border:1px dashed var(--im);cursor:pointer}
.ctr{background:var(--im-bg);border:1.5px dashed var(--im);border-radius:14px;padding:.55rem .75rem;margin-top:.5rem;color:var(--im-ink)} .ctr .pair{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:.5rem;margin:.35rem 0} .ctr .pair div{background:rgba(255,255,255,.85);border-radius:10px;padding:.35rem .55rem;color:var(--ink);overflow-wrap:anywhere} .ctr .pair b{display:block;font-size:.78rem;color:var(--im-ink)} @media (max-width:700px){.ctr .pair{grid-template-columns:minmax(0,1fr)}}
.mleg{display:flex;flex-wrap:wrap;gap:.3rem .9rem;font-size:.84rem;color:var(--ink2);margin:.3rem 0}
@media (max-width:700px){.msent{grid-template-columns:1.8rem minmax(0,1fr)} .mtools{grid-column:2;justify-content:flex-start}}
.wfband{display:flex;flex-wrap:wrap;align-items:baseline;gap:.2rem .9rem;margin-bottom:1rem;padding:.7rem 1.1rem;border-radius:20px;color:#fff;background:linear-gradient(120deg,#6f63d2,#8f83e0 55%,#b76e9a);border:1px solid rgba(255,255,255,.55);box-shadow:inset 0 1px 0 rgba(255,255,255,.45),0 14px 30px -16px rgba(63,51,150,.75)} .wfband b{font-family:var(--display);font-size:1.2rem;letter-spacing:-.01em} .wfband span{font-size:.9rem;opacity:.95}
#tab-intake .card{border-color:rgba(214,206,250,.95)} #tab-intake .inum{background:rgba(111,99,210,.18)} #tab-intake .on .inum{background:linear-gradient(135deg,#8f83e0,#6f63d2);color:#fff} #tab-intake .isteps button.on{color:var(--im-ink)}
@media (max-width:900px){.ipipe{grid-template-columns:repeat(2,minmax(0,1fr))}}
` }));
const $ = (s, r = document) => r.querySelector(s);
function h(tag, attrs, ...kids) {
  const e = document.createElement(tag);
  if (attrs) for (const [k, v] of Object.entries(attrs)) {
    if (v == null || v === false) continue;
    if (k === 'class') e.className = v; else if (k.startsWith('on')) e.addEventListener(k.slice(2), v);
    else if (k === 'value' || k === 'checked' || k === 'disabled' || k === 'selected') e[k] = v; else e.setAttribute(k, v === true ? '' : v);
  }
  for (const k of kids.flat(Infinity)) { if (k == null || k === false) continue; e.append(k.nodeType ? k : document.createTextNode(String(k))); }
  return e;
}
const uid = p => p + Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
const clip = (s, n) => { s = String(s == null ? '' : s); return s.length > n ? s.slice(0, n - 1) + '…' : s; };
const NL = '\n';
let toastT; function toast(m) { const t = $('#toast'); t.textContent = m; t.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('on'), 4800); }
const STOP = new Set('the a an of to in on for and or is are was be by with at as each every any all that this its it from into than then has have per not no'.split(' '));
const tokset = t => new Set(String(t).toLowerCase().replace(/[^a-z0-9 ]+/g, ' ').split(/\s+/).filter(w => w.length > 1 && !STOP.has(w)));
function jaccard(a, b) { let i = 0; for (const x of a) if (b.has(x)) i++; const u = a.size + b.size - i; return u ? i / u : 0; }
const TYPES = ['Explicit', 'Implicit', 'Taste']; const TCOL = { Explicit: 'var(--ex)', Implicit: 'var(--im)', Taste: 'var(--ta)' };
const normType = v => { const t = String(v == null ? '' : v).trim(); return TYPES.find(x => x.toLowerCase() === t.toLowerCase()) || t; };
const normPts = v => { const s = String(v == null ? '' : v).trim(); if (!s) return ''; const x = parseFloat(s.replace(/[^0-9.+-]/g, '')); return isFinite(x) ? x : ''; };

/* ---------- state, kept in this browser ---------- */
const KEY = 'rubric-intake-v1';
const IN = { subs: {}, order: [], cur: null, step: 'plug', only: false, deleted: [], dirty: new Set(), n: {}, remote: null, ready: false, busy: false, syncing: false, timer: 0 };
function load() { try { const o = JSON.parse(localStorage.getItem(KEY) || 'null'); if (o && o.v === 1) { IN.subs = o.subs || {}; IN.deleted = o.deleted || []; IN.order = (o.order || []).filter(id => IN.subs[id]); } } catch (e) { } }
let saveT; function save() { clearTimeout(saveT); saveT = setTimeout(() => { try { localStorage.setItem(KEY, JSON.stringify({ v: 1, subs: IN.subs, order: IN.order, deleted: IN.deleted.slice(-300) })); } catch (e) { } }, 300); }
/* the same private account store Rubric Garden uses, so submissions follow the sign-in between devices; this browser stays the first copy */
const col = () => (typeof DBX !== 'undefined' && DBX.col) || null;
function index() {
  const items = Object.fromEntries(IN.order.filter(id => IN.subs[id]).map(id => [id, { updated: IN.subs[id].updated, n: IN.n[id] || 1 }]));
  for (const [id, m] of Object.entries((IN.remote && IN.remote.items) || {})) if (!items[id] && !IN.deleted.includes(id)) items[id] = m;
  return { v: 1, items, deleted: IN.deleted.slice(-300) };
}
async function flush() {
  if (!col() || !IN.ready || IN.busy) return; IN.busy = true; const ids = [...IN.dirty]; IN.dirty.clear();
  try {
    for (const id of ids) { const s = IN.subs[id]; if (!s) continue; const t = JSON.stringify(s), n = Math.max(1, Math.ceil(t.length / 70000)); for (let k = 0; k < n; k++) await dbSet('I-' + id + '-' + k, { s: t.slice(k * 70000, (k + 1) * 70000) }); IN.n[id] = n; }
    const ix = index(); await dbSet('intakeindex', ix); IN.remote = ix;
  } catch (e) { ids.forEach(i => IN.dirty.add(i)); }
  IN.busy = false; note();
}
async function sync() {
  if (!col() || IN.syncing || IN.ready) return; IN.syncing = true; let changed = false;
  try {
    const snap = await withTimeout(col().doc('intakeindex').get(), 10000); const ix = snap.exists ? JSON.parse(JSON.stringify(snap.data())) : { items: {}, deleted: [] }; IN.remote = ix;
    IN.deleted = [...new Set([...(ix.deleted || []), ...IN.deleted])]; for (const id of IN.deleted) if (IN.subs[id]) { delete IN.subs[id]; changed = true; }
    for (const [id, m] of Object.entries(ix.items || {})) {
      if (IN.deleted.includes(id)) continue; const L = IN.subs[id]; IN.n[id] = m.n || 1;
      if (!L || (m.updated || 0) > (L.updated || 0)) { const parts = []; for (let k = 0; k < (m.n || 1); k++) { const d = await col().doc('I-' + id + '-' + k).get(); parts.push(d.exists ? (d.data().s || '') : ''); } try { IN.subs[id] = JSON.parse(parts.join('')); if (!IN.order.includes(id)) IN.order.push(id); changed = true; } catch (e) { } }
      else if ((L.updated || 0) > (m.updated || 0)) IN.dirty.add(id);
    }
    for (const id of Object.keys(IN.subs)) if (!(ix.items || {})[id]) IN.dirty.add(id);
    IN.order = IN.order.filter(id => IN.subs[id]); IN.ready = true; if (changed) save(); if (await applyFills()) changed = true; if (IN.dirty.size) flush();
  } catch (e) { }
  IN.syncing = false; if (changed) render(); else note();
}
/* types that Claude filled in from a chat session wait in one small document. They are applied here, only to rows that still have no type, and stay marked as Claude's until you change them */
const FILL_T = { E: 'Explicit', I: 'Implicit', T: 'Taste' }, FILL_W = { E: 'The prompt asks for this outright.', I: 'Not stated in the prompt. A capable specialist would do it.', T: 'Expert judgement beyond what the prompt and inputs call for.' };
async function applyFills() {
  try {
    const d = await withTimeout(col().doc('claudefill').get(), 8000); if (!d.exists) return false; const f = d.data() || {}; let n = 0;
    for (const [sid, rows] of Object.entries(f.fills || {})) { const s = IN.subs[sid]; if (!s || (s.fillAt || 0) >= (f.at || 0)) continue; let k = 0; if (typeof rows.types === 'string') { if (rows.n !== s.rows.length) { toast('Claude\u2019s types for "' + (s.title || 'a submission') + '" were not applied, because its rows changed since they were prepared.'); continue; } s.rows.forEach((r, i) => { const y = FILL_T[rows.types[i]]; if (y && !r.type) { r.type = y; r.typeBy = 'claude'; r.typeWhy = String((rows.why && rows.why[i]) || FILL_W[rows.types[i]]); k++; } }); } else for (const r of s.rows) { const x = rows[r.id]; if (x && !r.type && TYPES.includes(x.type)) { r.type = x.type; r.typeBy = 'claude'; r.typeWhy = String(x.why || ''); k++; } } s.fillAt = f.at || Date.now(); s.updated = Date.now(); IN.dirty.add(sid); n += k; }
    if (n) { save(); toast(n + ' row type' + (n === 1 ? '' : 's') + ' filled in by Claude. They are marked, and you can change any of them.'); } return n > 0;
  } catch (e) { return false; }
}
function note() { const el = $('#inSave'); if (el) el.textContent = !col() ? 'Submissions are saved in this browser.' : !IN.ready ? 'Saved in this browser. Connecting to your account\u2026' : IN.dirty.size || IN.busy ? 'Saving to your account\u2026' : 'Submissions are saved to your account.'; }
const cur = () => IN.subs[IN.cur];
function newSub() { const s = { id: uid('s'), title: '', expert: '', prompt: '', rows: [], rubricFrom: '', pChk: {}, rChk: {}, pVerdict: '', rVerdict: '', pNotes: '', rNotes: '', ai: {}, handed: 0, created: Date.now(), updated: Date.now() }; IN.subs[s.id] = s; IN.order.unshift(s.id); IN.cur = s.id; IN.step = 'plug'; save(); render(); }
const touch = s => { s.updated = Date.now(); save(); if (col()) { IN.dirty.add(s.id); clearTimeout(IN.timer); IN.timer = setTimeout(flush, 2000); note(); } };
function status(s) {
  if (s.handed) return ['Handed off', 'st-done', 'done'];
  if (s.pVerdict === 'changes' || s.rVerdict === 'changes') return ['Changes requested', 'st-rev', 'chg'];
  if (s.pVerdict === 'ok' && s.rVerdict === 'ok') return ['Approved', 'st-final', 'ok'];
  if (s.pVerdict || s.rVerdict || Object.keys(s.pChk).length || Object.keys(s.rChk).length || Object.keys(s.ai).length) return ['In review', 'st-ready', 'rev'];
  return ['Received', 'st-new', 'new'];
}

/* ---------- reading what the expert sent ---------- */
function splitSents(text) {
  const out = [];
  for (const line of String(text || '').replace(/\r\n?/g, '\n').split('\n')) { if (!line.trim()) continue; for (const p of line.split(/(?<=[.!?]["')\]]?)\s+(?=[A-Z0-9"'(\[])/)) if (/[A-Za-z0-9]{2}/.test(p)) out.push(p.trim()); }
  return out;
}
function rowsFromTable(fields, data) {
  const lc = fields.map(f => String(f).toLowerCase().trim()); const pick = (re, not) => lc.findIndex((f, i) => re.test(f) && !not.includes(i));
  let ti = pick(/^(criterion|criteria|rubric|rubric item|rubric row|row|item|requirement|check|description|text|statement)$/, []); if (ti < 0) ti = pick(/criteri|rubric|requirement|descr|statement|check|item/, []);
  if (ti < 0) { let bl = 0; fields.forEach((_, i) => { const L = data.slice(0, 200).reduce((a, r) => a + String(r[i] || '').length, 0); if (L > bl) { bl = L; ti = i; } }); }
  if (ti < 0) return [];
  let yi = pick(/^(type|category|kind|class|dimension)$/, [ti]); if (yi < 0) yi = pick(/type|categor/, [ti]);
  let pi = pick(/^(points?|pts|score|weight|marks?|value)$/, [ti, yi]); if (pi < 0) pi = pick(/point|pts|score|weight|mark/, [ti, yi]);
  return data.map((r, n) => ({ id: uid('r') + n, text: String(r[ti] == null ? '' : r[ti]).trim(), type: yi >= 0 ? normType(r[yi]) : '', pts: pi >= 0 ? normPts(r[pi]) : '' })).filter(r => r.text);
}
function rowsFromLines(text) {
  const rows = [];
  for (let line of String(text).replace(/\r\n?/g, '\n').split('\n')) {
    line = line.replace(/^\s*(?:[-*•]|\(?\d{1,3}[.)]|[a-z][.)])\s+/, '').trim(); if (line.length < 4) continue;
    let pts = ''; const m = line.match(/\s*[(\[]\s*([+-]?\d+(?:\.\d+)?)\s*(?:pts?|points?)\s*[)\]]\s*$/i); if (m) { pts = +m[1]; line = line.slice(0, m.index).trim(); }
    let type = ''; const t = line.match(/^\[?(Explicit|Implicit|Taste)\]?\s*[:\-]\s*/i); if (t) { type = normType(t[1]); line = line.slice(t[0].length); }
    rows.push({ id: uid('r') + rows.length, text: line, type, pts });
  }
  return rows;
}
function rowsFromText(text) {
  const t = String(text).trim(); if (!t) return [];
  if (typeof libParsePaste === 'function') { try { const R = libParsePaste(t, 'pasted'); if (R && R.rows.length) return R.rows.map((r, n) => ({ id: uid('r') + n, text: r.text, type: normType(r.type), pts: r.pts })); } catch (e) { } }
  const first = t.split('\n')[0]; const delim = /\t/.test(first) ? '\t' : (first.split(',').length >= 2 && /criteri|rubric|row|type|points|pts|item/i.test(first)) ? ',' : '';
  if (delim) { const g = Papa.parse(t, { delimiter: delim, skipEmptyLines: 'greedy' }).data; if (g.length > 1) { const rows = rowsFromTable(g[0], g.slice(1)); if (rows.length) return rows; } }
  return rowsFromLines(t);
}
function rowsFromJson(o) {
  const src = o && o.project && Array.isArray(o.project.rows) ? o.project.rows : o && o.rubric && Array.isArray(o.rubric.rows) ? o.rubric.rows : Array.isArray(o) ? o : o && Array.isArray(o.rows) ? o.rows : o && Array.isArray(o.criteria) ? o.criteria : null;
  if (!src) throw new Error('this JSON does not look like a rubric');
  return src.map((r, n) => typeof r === 'string' ? { id: uid('r') + n, text: r.trim(), type: '', pts: '' } : { id: uid('r') + n, text: String(r.text || r.criterion || r.criteria || r.description || '').trim(), type: normType(r.type), pts: normPts(r.pts != null ? r.pts : r.points) }).filter(r => r.text);
}
const xmlText = s => s.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&amp;/g, '&');
async function docxText(file) {
  const z = await JSZip.loadAsync(file); const f = z.file('word/document.xml'); if (!f) throw new Error('no document text inside'); const xml = await f.async('string'); const out = [];
  for (const m of xml.matchAll(/<w:p[ >][\s\S]*?<\/w:p>/g)) { let t = ''; for (const r of m[0].matchAll(/<w:t(?:\s[^>]*)?>([\s\S]*?)<\/w:t>|<w:tab\/>/g)) t += r[1] != null ? xmlText(r[1]) : '\t'; out.push(t); }
  return out.join('\n').replace(/\n{3,}/g, '\n\n').trim();
}
let xlsxP; const xlsxLib = () => xlsxP || (xlsxP = new Promise((res, rej) => { const s = document.createElement('script'); s.src = 'https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js'; s.onload = res; s.onerror = () => { xlsxP = null; rej(new Error('the Excel reader could not load')); }; document.head.append(s); }));
const extOf = n => (String(n).match(/\.([A-Za-z0-9]+)$/) || ['', ''])[1].toLowerCase();
async function fileText(file) { const e = extOf(file.name); if (e === 'docx') return docxText(file); if (e === 'pdf' || e === 'doc') throw new Error('this page reads .txt, .md and .docx. Paste the text instead'); return (await file.text()).replace(/^﻿/, ''); }
async function fileRows(file) {
  const e = extOf(file.name);
  if (e === 'xlsx' || e === 'xls' || e === 'xlsm') { await xlsxLib(); const wb = XLSX.read(await file.arrayBuffer(), { type: 'array' }); for (const n of wb.SheetNames) { const g = XLSX.utils.sheet_to_json(wb.Sheets[n], { header: 1, raw: false, defval: '' }).filter(r => r.some(v => String(v).trim())); if (g.length > 1) { const rows = rowsFromTable(g[0].map(String), g.slice(1)); if (rows.length) return rows; } } return []; }
  if (e === 'json') return rowsFromJson(JSON.parse(await file.text()));
  if (e === 'csv' || e === 'tsv') { const g = Papa.parse((await file.text()).replace(/^﻿/, ''), { delimiter: e === 'tsv' ? '\t' : '', skipEmptyLines: 'greedy' }).data; return g.length > 1 ? rowsFromTable(g[0], g.slice(1)) : []; }
  return rowsFromLines(await fileText(file));
}

/* ---------- measured checks ---------- */
const VAGUE = /\b(appropriate(?:ly)?|reasonabl[ey]|as needed|as necessary|etc\.?|and so on|some kind of|various|proper(?:ly)?|adequate(?:ly)?|relevant|if possible|as you see fit|high[- ]quality|best practices?|good|nice)\b/i;
const ASK = /\b(create|write|draft|produce|build|make|put together|prepare|summari[sz]e|analy[sz]e|calculate|compute|compare|list|include|provide|send|deliver|tell (?:us|me)|recommend|flag|identify|explain|show|chart|plot|map|export|return|generate|design|review|update|fix)\b/i;
const INPUT = /\b(attach(?:ed|ment)s?|enclosed|upload(?:ed)?|files?|spreadsheet|workbook|dataset|folder|zip|\w+\.(?:csv|xlsx?|pdf|docx?|json|txt|png|jpe?g|geojson|shp))\b/i;
function promptFacts(text) {
  const sents = splitSents(text).map((t, i) => { const w = (t.match(/\S+/g) || []).length; const f = []; const v = t.match(VAGUE); if (v) f.push(['vague word "' + v[1] + '"', 1]); if (w > 40) f.push(['long sentence, ' + w + ' words', 1]); if (ASK.test(t)) f.push(['asks for something', 0]); if (INPUT.test(t)) f.push(['mentions an input', 0]); if (/\d/.test(t)) f.push(['has a number or date', 0]); if (/\?\s*$/.test(t)) f.push(['question', 0]); return { i, t, w, f }; });
  const has = k => sents.filter(s => s.f.some(x => x[0].startsWith(k))).length;
  return { sents, words: sents.reduce((a, s) => a + s.w, 0), asks: has('asks'), inputs: has('mentions'), vague: has('vague'), long: has('long') };
}
function lintRow(t) {
  const out = []; t = String(t || '');
  const j = t.match(/\b(correct(?:ly)?|proper(?:ly)?|appropriate(?:ly)?|reasonabl[ey]|credibl[ey]|defensibl[ey]|adequate(?:ly)?|sufficient(?:ly)?|suitabl[ey]|roughly|about half)\b/i); if (j) out.push('judgement word "' + j[1] + '"');
  const g = t.match(/\b(pass(?:es)? if|fails? if|full credit|partial credit|award(?:ed)? \d|deduct)\b/i); if (g) out.push('tells the grader how to score ("' + g[1] + '")');
  if (/\sand\s/i.test(t) && t.split(/\s+/).length > 9) out.push('"and" may be joining 2 checks');
  if (/;/.test(t)) out.push('semicolon'); if (t.split(/\s+/).filter(Boolean).length > 45) out.push('long row'); if (/[^\x00-\x7F]/.test(t)) out.push('non-ASCII character');
  return out;
}
function rubricFacts(rows) {
  const toks = rows.map(r => tokset(r.text)); const open = new Map(); const flags = rows.map(() => []);
  rows.forEach((r, i) => {
    flags[i].push(...lintRow(r.text)); if (!r.type) flags[i].push('no type'); else if (!TYPES.includes(r.type)) flags[i].push('type "' + r.type + '" is not Explicit, Implicit or Taste');
    if (r.pts === '' || r.pts == null) flags[i].push('no points'); else if (+r.pts === 0 || +r.pts > 4 || +r.pts < -3) flags[i].push('points outside 1 to 4 (or -1 to -3)');
    for (let j = 0; j < i; j++) if (toks[i].size > 2 && jaccard(toks[i], toks[j]) >= 0.72) { const q = rows[j], dt = r.type && q.type && r.type !== q.type, dp = r.pts !== '' && q.pts !== '' && +r.pts !== +q.pts; flags[i].push('reads like row ' + (j + 1) + (dt || dp ? ', yet they disagree on ' + [dt ? 'type (' + q.type + ' and ' + r.type + ')' : '', dp ? 'points (' + q.pts + ' and ' + r.pts + ')' : ''].filter(Boolean).join(' and ') : '')); break; }
    const o = r.text.toLowerCase().split(/\s+/).slice(0, 3).join(' '); if (open.has(o)) flags[i].push('opens with the same words as row ' + (open.get(o) + 1)); else open.set(o, i);
  });
  const tc = {}; rows.forEach(r => { const t = TYPES.includes(r.type) ? r.type : 'No type'; tc[t] = (tc[t] || 0) + 1; });
  return { flags, tc, flagged: flags.filter(f => f.length).length, neg: rows.filter(r => +r.pts < 0).length, pts: rows.reduce((a, r) => a + (+r.pts > 0 ? +r.pts : 0), 0) };
}
function fitFacts(s) {
  const sents = splitSents(s.prompt).map((t, i) => ({ i, t, tok: tokset(t), rows: [] })); const loose = [];
  s.rows.forEach((r, n) => { const tok = tokset(r.text); let best = null, bs = 0; for (const x of sents) { let sh = 0; for (const w of tok) if (x.tok.has(w)) sh++; if (sh < 2) continue; const sc = sh / Math.min(tok.size, x.tok.size); if (sc > bs) { bs = sc; best = x; } } if (best && bs >= 0.4) best.rows.push(n); else loose.push(n); });
  return { sents, loose, bare: sents.filter(x => !x.rows.length && ASK.test(x.t)), covered: sents.filter(x => x.rows.length).length };
}

/* ---------- Claude's read (optional) ---------- */
const RULES = 'House rules for rubric rows: one check per row; each row is a plain statement that is true of a successful output, with no scoring words; it says where to look; it checks the outcome, never a method; no judgement words (correct, proper, appropriate, reasonable, adequate); real numbers and names from the inputs where the grader needs them; negative rows describe one specific failure and carry minus points; points run 1 to 4, negative rows -1 to -3. Types: Explicit = the prompt states it outright. Implicit = unstated, but a capable specialist does it, usually because the data forces it. Taste = expert judgement past both.';
const BUSY = {}; const ERR = {};
const AI_ERR = { not_granted: 'Claude was not allowed for this page. Reload and choose Allow when asked.', rate_limited: 'Claude is busy or your limit was reached. Wait a little and try again.', refused: 'Claude declined this request.', prompt_too_large: 'The text is too long to send in one go.' };
async function askClaude(kind) {
  const s = cur(); if (!CAP.sample || BUSY[kind]) return; BUSY[kind] = true; ERR[kind] = ''; render();
  const rows = s.rows.slice(0, 400).map((r, i) => (i + 1) + '. [' + (r.type || 'no type') + ', ' + (r.pts === '' ? 'no' : r.pts) + ' pts] ' + clip(r.text, 240)).join(NL);
  const P = ['TASK PROMPT:', '"""', s.prompt.slice(0, 30000) || '(none)', '"""'];
  const ask = kind === 'prompt' ? ['You help a project manager vet a task prompt that an outside expert wrote. An AI model will be given this prompt and its input files, then graded with a rubric. Judge the prompt on its own.', '', ...P, '', 'List up to 10 problems, most serious first: anything unclear or open to 2 readings, a deliverable that is not pinned down, an input that is mentioned but not described, a hidden answer or grader hint, a request that cannot be done from the stated inputs, an unrealistic voice. Do not pad the list. If the prompt is sound, return an empty array.', 'Reply with only a JSON array. Each item: {"issue":"<the problem, max 25 words>","quote":"<the exact words of the prompt it is about, or empty>","severity":"high|medium|low","fix":"<what to ask the expert to change, max 25 words>"}. Plain ASCII.']
    : kind === 'rubric' ? ['You help a project manager vet a grading rubric that an outside expert wrote for the task below. Judge the rubric rows against the house rules.', '', RULES, '', ...P, '', 'RUBRIC ROWS (' + s.rows.length + '):', rows || '(none)', '', 'List up to 14 problems, most serious first: a row that breaks a house rule, a row a grader with no background could not check, a row with the wrong type, 2 rows that check the same thing, points that do not fit the weight of the check. Name the row number. Do not pad the list.', 'Reply with only a JSON array. Each item: {"row":<row number or 0 for the rubric as a whole>,"issue":"<the problem, max 25 words>","severity":"high|medium|low","fix":"<a rewrite or what to ask the expert, max 30 words>"}. Plain ASCII.']
      : ['You help a project manager check whether a grading rubric fits the task prompt it was written for.', '', RULES, '', ...P, '', 'RUBRIC ROWS (' + s.rows.length + '):', rows || '(none)', '', 'List up to 12 mismatches, most serious first: something the prompt asks for that no row checks, a row that checks something the prompt never asks for and no specialist would expect, a row that contradicts the prompt. Do not pad the list.', 'Reply with only a JSON array. Each item: {"row":<row number, or 0 when it is a gap with no row>,"issue":"<the mismatch, max 25 words>","quote":"<the exact words of the prompt it is about, or empty>","severity":"high|medium|low","fix":"<what to add or change, max 25 words>"}. Plain ASCII.'];
  try {
    const ans = await CAP.sample.json(ask.join(NL), { cache: false });
    s.ai[kind] = { at: Date.now(), list: (Array.isArray(ans) ? ans : []).filter(x => x && x.issue).slice(0, 16).map(x => ({ id: uid('a'), row: parseInt(x.row, 10) || 0, issue: String(x.issue), quote: String(x.quote || ''), sev: /high/i.test(x.severity) ? 'high' : /low/i.test(x.severity) ? 'low' : 'medium', fix: String(x.fix || '') })) }; touch(s);
  } catch (e) { ERR[kind] = AI_ERR[e && e.code] || 'Claude could not answer just now. Try again.'; }
  BUSY[kind] = false; render();
}
function aiBlock(kind, what) {
  const s = cur(), a = s.ai[kind];
  if (CAP.sampleKnown && !CAP.sample) return h('p', { class: 'hint' }, 'Claude is not built into this copy, so this step shows the measured checks only.');
  return h('div', null, h('h3', null, "Claude's read", a ? h('span', { class: 'ichip', style: 'margin-left:.5rem' }, a.list.length) : null),
    a ? (a.list.length ? a.list.map(x => h('div', { class: 'iai ' + x.sev }, h('div', { class: 'grow' }, h('b', null, (x.row ? 'Row ' + x.row + ': ' : '') + x.issue), x.quote ? h('q', null, x.quote) : null, x.fix ? h('small', null, 'Suggested: ' + x.fix) : null), h('span', { class: 'ichip' }, x.sev), h('button', { class: 'icon', 'aria-label': 'Dismiss this point', title: 'Dismiss', onclick: () => { a.list = a.list.filter(y => y !== x); touch(s); render(); } }, '×'))) : h('p', { class: 'empty' }, 'Claude found nothing to raise.'))
      : h('p', { class: 'hint' }, 'Optional. Claude reads ' + what + ' and lists what it would question. Treat each point as a lead to check, and dismiss the ones you disagree with. The ones you keep go into the feedback for the expert.'),
    ERR[kind] ? h('div', { class: 'errbox' }, ERR[kind]) : null,
    h('div', { class: 'row' }, BUSY[kind] ? h('span', { class: 'working' }, h('span', { class: 'spin' }), 'Reading') : h('button', { class: 'btn sm', disabled: !CAP.sample, onclick: () => askClaude(kind) }, a ? 'Ask again' : 'Ask Claude')));
}

/* ---------- contradictions: Claude points at pairs that cannot both hold. Shown in lilac, apart from your own yellow highlight ---------- */
async function askContra() {
  const s = cur(); if (!CAP.sample || BUSY.contra) return; BUSY.contra = true; ERR.contra = ''; render(); const ss = splitSents(s.prompt), rows = s.rows.slice(0, 400);
  const ask = ['You help a project manager find contradictions in a task prompt and the grading rubric written for it. A contradiction is a pair of statements that cannot both hold: two prompt sentences that ask for incompatible things; numbers, dates, counts, units, names or formats that disagree; a rubric row that checks the opposite of what the prompt asks, or something the prompt rules out; two rubric rows that cannot both be satisfied, or the same check with different points or type. Gaps, vague wording and style problems are not contradictions. Do not pad. If there are none, return an empty array.', '',
    'PROMPT SENTENCES:', ...ss.map((x, i) => 'S' + (i + 1) + ': ' + x), '', 'RUBRIC ROWS:', ...(rows.length ? rows.map((r, i) => 'R' + (i + 1) + ' [' + (r.type || 'no type') + ', ' + (r.pts === '' ? 'no' : r.pts) + ' pts] ' + clip(r.text, 300)) : ['(none)']), '',
    'List up to 15, most serious first. Reply with only a JSON array. Each item: {"a":"<S or R and its number, like S4>","b":"<the other one, like R12>","why":"<how they conflict, max 30 words>","severity":"high|medium|low","fix":"<what to ask the expert, max 20 words>"}. Plain ASCII.'];
  try {
    const ans = await CAP.sample.json(ask.join(NL), { cache: false }); const ref = v => { const m = String(v || '').match(/^\s*([SR])\s*(\d+)/i); if (!m) return null; const k = m[1].toUpperCase(), n = +m[2] - 1; return (k === 'S' ? ss[n] : rows[n]) ? { k, n, key: k === 'S' ? sentKeys(s.prompt)[n] : rows[n].id } : null; };
    s.ai.contra = { at: Date.now(), list: (Array.isArray(ans) ? ans : []).map(x => ({ id: uid('c'), a: ref(x && x.a), b: ref(x && x.b), why: String((x && x.why) || ''), fix: String((x && x.fix) || ''), sev: /high/i.test(x && x.severity) ? 'high' : /low/i.test(x && x.severity) ? 'low' : 'medium' })).filter(x => x.a && x.b && x.why).slice(0, 15) }; touch(s);
  } catch (e) { ERR.contra = AI_ERR[e && e.code] || 'Claude could not answer just now. Try again.'; }
  BUSY.contra = false; render();
}
/* where each end of a contradiction sits now: a sentence is found again by its words, a row by its id, so edits elsewhere do not break the link */
function contraNow(s) {
  const ks = sentKeys(s.prompt), ss = splitSents(s.prompt); const at = e => { if (e.k === 'S') { const i = ks.indexOf(e.key); return i < 0 ? null : { k: 'S', i, lab: 'sentence ' + (i + 1), text: ss[i] }; } const i = s.rows.findIndex(r => r.id === e.key); return i < 0 ? null : { k: 'R', i, lab: 'row ' + (i + 1), text: s.rows[i].text }; };
  return ((s.ai.contra && s.ai.contra.list) || []).map(x => ({ x, a: at(x.a), b: at(x.b) })).filter(c => c.a && c.b);
}
function contraChips(s, k, i) { return contraNow(s).flatMap(c => c.a.k === k && c.a.i === i ? [[c, c.b]] : c.b.k === k && c.b.i === i ? [[c, c.a]] : []).map(([c, o]) => h('button', { type: 'button', class: 'iflag cl', title: c.x.why + ' Click to see both.', onclick: () => go('fit') }, '✦ Claude: contradicts ' + o.lab)); }
function contraCard(s) {
  const L = contraNow(s), a = s.ai.contra, gone = a ? a.list.length - L.length : 0;
  if (CAP.sampleKnown && !CAP.sample) return h('section', { class: 'card' }, h('h2', null, 'Contradictions'), h('p', { class: 'hint' }, 'Claude is not built into this copy, so contradictions cannot be searched for here. Rows that read alike but disagree on type or points are still flagged on the Rubric step.'));
  return h('section', { class: 'card' }, h('h2', null, 'Contradictions', a ? h('span', { class: 'ichip', style: 'margin-left:.5rem' }, L.length) : null),
    h('p', { class: 'hint' }, 'Claude looks for pairs that cannot both hold: inside the prompt, inside the rubric, and between the two. Each pair is then outlined in dashed lilac wherever those sentences and rows appear, apart from your own yellow highlight. Check each one. Dismiss the ones that are not real.'),
    L.map(c => h('div', { class: 'ctr' }, h('div', { class: 'row', style: 'margin-top:0' }, h('b', null, '✦ Claude: ' + c.a.lab + ' and ' + c.b.lab + ' conflict'), h('span', { class: 'ichip' }, c.x.sev), h('span', { class: 'grow' }), h('button', { class: 'icon', 'aria-label': 'Dismiss this contradiction', title: 'Dismiss', onclick: () => { a.list = a.list.filter(y => y !== c.x); touch(s); render(); } }, '×')),
      h('div', { class: 'pair' }, h('div', null, h('b', null, c.a.lab), c.a.text), h('div', null, h('b', null, c.b.lab), c.b.text)), h('div', null, c.x.why), c.x.fix ? h('div', { style: 'font-size:.88rem;font-weight:700' }, 'Ask the expert: ' + c.x.fix) : null)),
    a && !L.length ? h('p', { class: 'empty' }, 'Claude found no contradictions.') : null, gone ? h('p', { class: 'hint' }, gone + ' earlier finding' + (gone > 1 ? 's point' : ' points') + ' at text that has since changed, so ' + (gone > 1 ? 'they are' : 'it is') + ' hidden.') : null,
    ERR.contra ? h('div', { class: 'errbox' }, ERR.contra) : null,
    h('div', { class: 'row' }, BUSY.contra ? h('span', { class: 'working' }, h('span', { class: 'spin' }), 'Looking for contradictions') : h('button', { class: 'btn sm', disabled: !CAP.sample || (!s.prompt.trim() && !s.rows.length), onclick: askContra }, a ? 'Look again' : 'Highlight contradictions with Claude')));
}

/* ---------- shared pieces ---------- */
const P_CHECKS = [['asks', 'It says exactly what to hand back (each deliverable and its format).'], ['inputs', 'Every input it mentions is one the model will receive.'], ['alone', 'The task can be done from the prompt and inputs alone.'], ['nokey', 'It holds no answer key and no hints for the grader.'], ['voice', 'It reads like a real request from a real person.'], ['scope', 'The size of the task suits the project.']];
const R_CHECKS = [['cover', 'Every deliverable in the prompt has at least 1 row.'], ['types', 'The mix of Explicit, Implicit and Taste suits the task.'], ['check', 'A grader with no background could check each row.'], ['keys', 'Answer keys in the rows come from the inputs and are right.'], ['weights', 'Points follow how much each check matters.'], ['neg', 'Negative rows name one specific failure each.']];
function checklist(list, store, s) { return list.map(([k, t]) => h('label', { class: 'ichk' }, h('input', { type: 'checkbox', checked: !!store[k], onchange: e => { if (e.target.checked) store[k] = 1; else delete store[k]; touch(s); renderSteps(); } }), h('span', null, t))); }
function verdictCard(s, key, notesKey, label) {
  const set = v => { s[key] = s[key] === v ? '' : v; touch(s); render(); };
  return h('section', { class: 'card iverdict' }, h('h2', null, 'Your verdict on the ' + label),
    h('div', { class: 'row' }, h('button', { class: 'btn yes' + (s[key] === 'ok' ? ' on' : ''), 'aria-pressed': s[key] === 'ok', onclick: () => set('ok') }, 'Approve'), h('button', { class: 'btn no' + (s[key] === 'changes' ? ' on' : ''), 'aria-pressed': s[key] === 'changes', onclick: () => set('changes') }, 'Needs changes'), h('span', { class: 'hint in' }, 'Nothing is decided for you. The checks above are there to inform this call.')),
    h('label', { class: 'ilab', style: 'margin-top:.7rem' }, 'Notes for the expert', h('textarea', { placeholder: 'What should change, in your words', oninput: e => { s[notesKey] = e.target.value; touch(s); } }, s[notesKey])));
}
const tile = (n, lab, warn) => h('div', { class: 'itile' + (warn ? ' warn' : '') }, h('b', null, n), h('span', null, lab));
const pickFile = (accept, fn) => { const i = h('input', { type: 'file', accept, class: 'sr', onchange: async e => { const f = e.target.files[0]; e.target.value = ''; if (f) { try { await fn(f); } catch (x) { toast(f.name + ': ' + ((x && x.message) || x)); } } } }); return i; };

/* ---------- marks on sentences: highlight, strike through, comment, quarantine. Kept beside the prompt, keyed by the sentence's own words ---------- */
function sentKeys(text) { const seen = {}; return splitSents(text).map(x => { const n = seen[x] = (seen[x] || 0) + 1; return x + (n > 1 ? ' #' + n : ''); }); }
const markOf = (s, k) => (s.marks && s.marks[k]) || null;
function setMark(s, k, patch) { s.marks = s.marks || {}; const m = Object.assign({}, s.marks[k], patch); for (const f of Object.keys(m)) if (!m[f]) delete m[f]; if (Object.keys(m).length) s.marks[k] = m; else delete s.marks[k]; touch(s); }
function markCounts(s) { const live = new Set(sentKeys(s.prompt)); const c = { hl: 0, st: 0, c: 0, q: 0, any: 0 }; for (const [k, m] of Object.entries(s.marks || {})) { if (!live.has(k)) continue; c.any++; if (m.hl) c.hl++; if (m.st) c.st++; if (m.c) c.c++; if (m.q) c.q++; } return c; }
/* the prompt with quarantined sentences left out. Every other character stays as the expert wrote it */
function promptWithout(s) {
  if (!markCounts(s).q) return s.prompt; const seen = {}, out = [];
  for (const line of String(s.prompt || '').replace(/\r\n?/g, '\n').split('\n')) {
    if (!line.trim()) { out.push(line); continue; } const keep = [];
    const bits = line.split(/((?<=[.!?]["')\]]?)\s+(?=[A-Z0-9"'(\[]))/);   // text, gap, text, gap ... so the expert's own spacing is kept
    for (let k = 0; k < bits.length; k += 2) { const p = bits[k], gap = bits[k + 1] || ''; let drop = false; if (/[A-Za-z0-9]{2}/.test(p)) { const x = p.trim(), n = seen[x] = (seen[x] || 0) + 1; const m = markOf(s, x + (n > 1 ? ' #' + n : '')); drop = !!(m && m.q); } if (!drop) keep.push(p, gap); }
    if (keep.length) { keep.pop(); out.push(keep.join('').replace(/\s+$/, '')); }
  }
  return out.join('\n').replace(/\n{3,}/g, '\n\n').trim();
}
const OPEN_NOTE = new Set();
function markRow(s, i, text, key, flags) {
  const m = markOf(s, key) || {}; const tog = f => { setMark(s, key, { [f]: m[f] ? 0 : 1 }); render(); }; const showNote = !!m.c || OPEN_NOTE.has(s.id + key);
  const btn = (cls, f, lab, tip, on, fn) => h('button', { type: 'button', class: cls, 'aria-pressed': String(!!on), title: tip, onclick: fn || (() => tog(f)) }, lab);
  const cc = contraChips(s, 'S', i);
  return h('div', { class: 'msent' + (m.q ? ' qr' : '') + (cc.length ? ' ct' : '') }, h('span', { class: 'num' }, i + 1),
    h('div', { class: 'mt' + (m.hl ? ' hl' : '') + (m.st ? ' st' : '') }, h('span', { class: 'tx' }, text), ' ', m.q ? h('span', { class: 'iflag' }, 'quarantined') : null, (flags || []).map(y => h('span', { class: 'iflag' + (y[1] ? '' : ' info') }, y[0])), cc),
    h('div', { class: 'mtools', role: 'group', 'aria-label': 'Marks for sentence ' + (i + 1) }, btn('b-hl', 'hl', 'Highlight', 'Highlight this sentence', m.hl), btn('b-st', 'st', 'Strike', 'Strike this sentence through: you think it should go', m.st), btn('b-cm', 'c', 'Comment', 'Write a comment on this sentence', showNote, () => { const id = s.id + key; if (showNote && !m.c) OPEN_NOTE.delete(id); else OPEN_NOTE.add(id); render(); requestAnimationFrame(() => { const el = document.querySelector('[data-note="' + CSS.escape(key) + '"]'); if (el) el.focus(); }); }), btn('b-qr', 'q', 'Quarantine', 'Set this sentence aside: it stays in the expert’s text but is held out of the project', m.q)),
    showNote ? h('div', { class: 'mnote' }, h('input', { class: 'inp', type: 'text', value: m.c || '', 'data-note': key, placeholder: 'Your comment on this sentence', 'aria-label': 'Comment on sentence ' + (i + 1), oninput: e => { s.marks = s.marks || {}; const cur = Object.assign({}, s.marks[key]); if (e.target.value) cur.c = e.target.value; else delete cur.c; if (Object.keys(cur).length) s.marks[key] = cur; else delete s.marks[key]; touch(s); } }), h('button', { class: 'link', onclick: () => { OPEN_NOTE.delete(s.id + key); setMark(s, key, { c: '' }); render(); } }, 'Remove')) : null);
}
const markLegend = c => h('div', { class: 'mleg' }, h('span', null, c.hl + ' highlighted'), h('span', null, c.st + ' struck through'), h('span', null, c.c + ' with a comment'), h('span', null, c.q + ' quarantined'), h('span', null, 'Marks sit on top of the text. The expert’s wording is never changed.'));

/* ---------- compare a prompt side by side, in the same two-column form as the Rubric library's compare view ---------- */
function alignSents(A, B) {
  const n = A.length, m = B.length, L = Array.from({ length: n + 1 }, () => new Uint16Array(m + 1));
  for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--) L[i][j] = A[i] === B[j] ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
  const out = []; let i = 0, j = 0, da = [], db = [];
  const flush = () => { const used = new Set(); for (const x of da) { let best = -1, bs = 0.34; const tx = tokset(A[x]); db.forEach((y, k) => { if (used.has(k)) return; const s = jaccard(tx, tokset(B[y])); if (s > bs) { bs = s; best = k; } }); if (best >= 0) { for (let k = 0; k < best; k++) if (!used.has(k)) { used.add(k); out.push(['ins', -1, db[k]]); } used.add(best); out.push(['chg', x, db[best]]); } else out.push(['del', x, -1]); } db.forEach((y, k) => { if (!used.has(k)) out.push(['ins', -1, y]); }); da = []; db = []; };
  while (i < n && j < m) { if (A[i] === B[j]) { flush(); out.push(['eq', i++, j++]); } else if (L[i + 1][j] >= L[i][j + 1]) da.push(i++); else db.push(j++); }
  while (i < n) da.push(i++); while (j < m) db.push(j++); flush(); return out;
}
function comparePrompt(s) {
  const others = IN.order.map(id => IN.subs[id]).filter(x => x && x.id !== s.id && (x.prompt || '').trim());
  const projs = (typeof S !== 'undefined' ? S.order : []).map(id => S.projects[id]).filter(p => p && p.id !== 'example' && (p.prompt || '').trim());
  const opts = []; if (s.prompt0 && s.prompt0 !== s.prompt) opts.push(['first', 'This prompt as first saved here', s.prompt0]);
  others.forEach(x => opts.push(['s:' + x.id, 'Expert prompt: ' + clip(x.expert || x.title || 'untitled', 46), x.prompt])); projs.forEach(p => opts.push(['p:' + p.id, 'Project prompt: ' + clip(p.name, 46), p.prompt])); opts.push(['paste', 'Text I paste in', '']);
  let pick = opts[0][0], pasted = '', marks = true; const body = h('div'), paste = h('textarea', { class: 'short', placeholder: 'Paste the text to compare with, for example your integrated prompt', oninput: e => { pasted = e.target.value; draw(); } });
  const name = () => subName(s);
  const draw = () => {
    const o = opts.find(x => x[0] === pick), right = pick === 'paste' ? pasted : o[2]; paste.hidden = pick !== 'paste';
    if (!right.trim()) { body.replaceChildren(h('p', { class: 'empty' }, 'Paste some text above to compare.')); return; }
    const A = splitSents(s.prompt), B = splitSents(right), ops = alignSents(A, B); const c = { eq: 0, chg: 0, del: 0, ins: 0 }; ops.forEach(x => c[x[0]]++);
    const related = (c.eq + c.chg) >= 0.25 * Math.max(A.length, B.length, 1); const tb = h('tbody');
    const cell = (side, kind, n, kids) => [h('td', { class: 'dn' + (kind === 'del' || kind === 'add' ? ' ' + kind : '') }, n < 0 ? '' : n + 1), h('td', { class: 'dc ' + side + (kind ? ' ' + kind : ''), 'data-s': kind === 'del' ? '−' : kind === 'add' ? '+' : null }, kids)];
    if (related && marks) {
      for (const [k, a, b] of ops) {
        if (k === 'eq') tb.append(h('tr', null, cell('l', '', a, A[a]), cell('r', '', b, B[b])));
        else if (k === 'chg') { const d = typeof wordDiff === 'function' ? wordDiff(A[a], B[b]) : [['del', A[a]], ['ins', B[b]]]; tb.append(h('tr', null, cell('l', 'del', a, d.filter(x => x[0] !== 'ins').map(x => x[0] === 'eq' ? x[1] : h('span', { class: 'dx' }, x[1]))), cell('r', 'add', b, d.filter(x => x[0] !== 'del').map(x => x[0] === 'eq' ? x[1] : h('span', { class: 'ix' }, x[1]))))); }
        else if (k === 'del') tb.append(h('tr', null, cell('l', 'del', a, A[a]), cell('r', 'nil', -1, '')));
        else tb.append(h('tr', null, cell('l', 'nil', -1, ''), cell('r', 'add', b, B[b])));
      }
    } else { const pa = s.prompt.split(/\n\s*\n/).map(x => x.trim()).filter(Boolean), pb = right.split(/\n\s*\n/).map(x => x.trim()).filter(Boolean); for (let k = 0; k < Math.max(pa.length, pb.length); k++) tb.append(h('tr', null, cell('l', k < pa.length ? '' : 'nil', k < pa.length ? k : -1, pa[k] || ''), cell('r', k < pb.length ? '' : 'nil', k < pb.length ? k : -1, pb[k] || ''))); }
    const words = x => (x.match(/\S+/g) || []).length;
    body.replaceChildren(h('div', { class: 'tablewrap', style: 'max-height:62vh;overflow:auto' },
      h('div', { class: 'dhead' }, related && marks ? h('span', { class: 'dstat' }, c.eq + ' sentences the same · ', h('span', { class: 'e' }, c.chg + ' reworded'), ' · ', h('span', { class: 'm' }, c.del + ' only on the left'), ' · ', h('span', { class: 'p' }, c.ins + ' only on the right')) : h('span', { class: 'dstat' }, related ? 'Shown paragraph by paragraph, without marks.' : 'These two share little wording, so they are shown paragraph by paragraph without marks.'), h('span', { class: 'grow' }), h('span', { class: 'count' }, words(s.prompt) + ' words | ' + words(right) + ' words')),
      h('table', { class: 'dif split' }, h('colgroup', null, h('col', { class: 'cn' }), h('col'), h('col', { class: 'cn' }), h('col')), h('thead', null, h('tr', null, h('th', { colspan: 2 }, clip(name(), 60)), h('th', { colspan: 2 }, o[1]))), tb)));
  };
  const sel = h('select', { class: 'inp', style: 'min-width:min(24rem,80vw)', 'aria-label': 'What to compare with', onchange: e => { pick = e.target.value; draw(); } }, opts.map(o => h('option', { value: o[0] }, o[1]))); let close;
  close = modal(h('div', null, h('h3', null, 'Compare this prompt side by side'), h('p', { class: 'hint' }, 'Left: the prompt of this submission. Right: your pick. Nothing here changes either text.'),
    h('div', { class: 'row' }, h('label', { class: 'ilab' }, 'Compare with', sel), h('label', { class: 'ichk', style: 'padding:0' }, h('input', { type: 'checkbox', checked: true, onchange: e => { marks = e.target.checked; draw(); } }), h('span', null, 'Mark what differs')), h('span', { class: 'grow' }), h('button', { class: 'btn sm ghost', onclick: () => close() }, 'Close')), paste, body), { wide: true });
  const box = document.querySelector('#modal .mbox'); if (box) box.style.maxWidth = '92rem'; draw();
}

/* ---------- step 1: plug in ---------- */
function stepPlug(s) {
  if (s.prompt.trim() && s.prompt0 == null) { s.prompt0 = s.prompt; save(); }
  const pf = pickFile('.txt,.md,.docx', async f => { s.prompt = (await fileText(f)).trim(); touch(s); render(); toast('Prompt loaded from ' + f.name + '.'); });
  const rf = pickFile('.csv,.tsv,.xlsx,.xls,.xlsm,.json,.txt,.md,.docx', async f => { const rows = await fileRows(f); if (!rows.length) { toast('No rubric rows were found in ' + f.name + '.'); return; } s.rows = rows; s.rubricFrom = f.name; touch(s); render(); toast(rows.length + ' rows read from ' + f.name + '.'); });
  const paste = h('textarea', { placeholder: 'Paste CSV, JSON, cells copied from a sheet, or one row per line.\nThe summary fits on 1 page. (2 pts)' });
  return [
    h('section', { class: 'card' }, h('h2', null, 'Who sent it'),
      h('div', { class: 'grid2' }, h('label', { class: 'ilab' }, 'Task title', h('input', { class: 'inp', type: 'text', value: s.title, placeholder: 'For example: Dog park staffing summary', oninput: e => { s.title = e.target.value; touch(s); } })), h('label', { class: 'ilab' }, 'Expert', h('input', { class: 'inp', type: 'text', value: s.expert, placeholder: 'Name of the expert', oninput: e => { s.expert = e.target.value; touch(s); } })))),
    h('div', { class: 'grid2' },
      h('section', { class: 'card' }, h('h2', null, 'Their prompt'), h('p', { class: 'hint' }, 'Paste the task text exactly as the expert wrote it, or load a .txt, .md or .docx file.'),
        h('textarea', { class: 'big', placeholder: 'Paste the prompt here', oninput: e => { s.prompt = e.target.value; touch(s); renderSteps(); }, onchange: () => render() }, s.prompt), h('div', { class: 'row' }, h('label', { class: 'btn sm ghost' }, 'Load from a file', pf), h('button', { class: 'btn sm ghost', disabled: !s.prompt.trim(), onclick: () => comparePrompt(s) }, 'Compare side by side'), h('span', { class: 'hint' }, splitSents(s.prompt).length + ' sentences')),
        s.prompt.trim() ? (() => { const ks = sentKeys(s.prompt), ss = splitSents(s.prompt), c = markCounts(s); return h('details', { open: IN.markOpen || null, ontoggle: e => { IN.markOpen = e.target.open; } }, h('summary', { style: 'cursor:pointer;font-weight:700;color:var(--accent-deep);margin-top:.6rem' }, 'Mark up sentences: highlight, strike through, comment, quarantine' + (c.any ? ' (' + c.any + ' marked)' : '')), markLegend(c), ss.map((x, i) => markRow(s, i, x, ks[i]))); })() : null),
      h('section', { class: 'card' }, h('h2', null, 'Their rubric', s.rows.length ? h('span', { class: 'stchip st-final' }, s.rows.length + ' rows') : null), h('p', { class: 'hint' }, 'Load a spreadsheet (CSV, Excel), JSON, Word or text file, or paste rows as CSV, JSON or plain lines. The page looks for the row text, type and points.'),
        paste, h('div', { class: 'row' }, h('button', { class: 'btn sm', onclick: () => { const rows = rowsFromText(paste.value); if (!rows.length) { toast('No rows were found in what you pasted.'); return; } s.rows = rows; s.rubricFrom = 'pasted text'; touch(s); render(); toast(rows.length + ' rows read.'); } }, s.rows.length ? 'Replace with pasted rows' : 'Use pasted rows'), h('label', { class: 'btn sm ghost' }, 'Load from a file', rf)),
        s.rows.length ? h('p', { class: 'hint' }, 'Loaded from ' + s.rubricFrom + '. First row: "' + clip(s.rows[0].text, 110) + '"') : null)),
    h('div', { class: 'row' }, h('span', { class: 'grow' }), h('button', { class: 'btn', onclick: () => { if (!s.prompt.trim() && !s.rows.length) { toast('Add the prompt or the rubric first.'); return; } go(s.prompt.trim() ? 'prompt' : 'rubric'); } }, 'Start the checks'))
  ];
}

/* ---------- step 2: the prompt on its own ---------- */
function stepPrompt(s) {
  if (!s.prompt.trim()) return h('section', { class: 'card' }, h('h2', null, 'No prompt yet'), h('p', null, 'Add the prompt on the Plug in step first.'));
  const f = promptFacts(s.prompt); const ks = sentKeys(s.prompt), mc = markCounts(s); const list = IN.only ? f.sents.filter(x => x.f.some(y => y[1]) || markOf(s, ks[x.i])) : f.sents;
  return [
    h('section', { class: 'card' }, h('h2', null, 'What the page measured'), h('p', { class: 'hint' }, 'Counts taken from the text itself. The labels are word matches, so read them as pointers to where to look.'),
      h('div', { class: 'itiles' }, tile(f.words, 'words'), tile(f.sents.length, 'sentences'), tile(f.asks, 'sentences that ask for something'), tile(f.inputs, 'sentences that mention an input'), tile(f.vague, 'with a vague word', f.vague > 0), tile(f.long, 'over 40 words', f.long > 0)),
      h('div', { class: 'row' }, h('h3', { style: 'margin:0' }, 'Sentence by sentence'), h('span', { class: 'grow' }), h('button', { class: 'btn sm ghost', onclick: () => comparePrompt(s) }, 'Compare side by side'), h('label', { class: 'ichk', style: 'padding:0' }, h('input', { type: 'checkbox', checked: IN.only, onchange: e => { IN.only = e.target.checked; render(); } }), h('span', null, 'Only show flagged'))),
      markLegend(mc), list.length ? list.map(x => markRow(s, x.i, x.t, ks[x.i], x.f)) : h('p', { class: 'empty' }, 'No sentence is flagged or marked.')),
    h('div', { class: 'grid2' }, h('section', { class: 'card' }, h('h2', null, 'Your checklist'), h('p', { class: 'hint' }, 'Tick what holds. Anything left unticked is listed in the feedback for the expert.'), checklist(P_CHECKS, s.pChk, s)),
      h('section', { class: 'card' }, aiBlock('prompt', 'the prompt on its own'))),
    verdictCard(s, 'pVerdict', 'pNotes', 'prompt'),
    h('div', { class: 'row' }, h('span', { class: 'grow' }), h('button', { class: 'btn', onclick: () => go('rubric') }, 'Next: the rubric'))
  ];
}

/* ---------- step 3: the rubric on its own ---------- */
function stepRubric(s) {
  if (!s.rows.length) return h('section', { class: 'card' }, h('h2', null, 'No rubric yet'), h('p', null, 'Add the rubric on the Plug in step first.'));
  const f = rubricFacts(s.rows), n = s.rows.length; const body = h('tbody');
  s.rows.forEach((r, i) => {
    if (IN.only && !f.flags[i].length && !contraChips(s, 'R', i).length) return;
    body.append(h('tr', null, h('td', { class: 'num' }, i + 1),
      h('td', null, h('textarea', { rows: 1, 'aria-label': 'Row ' + (i + 1) + ' text', onchange: e => { r.text = e.target.value.trim(); touch(s); render(); } }, r.text), f.flags[i].map(x => h('span', { class: 'iflag' }, x)), contraChips(s, 'R', i)),
      h('td', null, h('input', { class: 'inp t' + (r.typeBy === 'claude' ? ' tby' : ''), list: 'inTypes', value: r.type, 'aria-label': 'Type of row ' + (i + 1) + (r.typeBy === 'claude' ? ', filled in by Claude' : ''), onchange: e => { r.type = normType(e.target.value); delete r.typeBy; delete r.typeWhy; touch(s); render(); } }), r.typeBy === 'claude' ? h('div', { class: 'tbyn', title: r.typeWhy || '' }, '\u2726 Claude', r.typeWhy ? h('span', null, ' \u00b7 ' + r.typeWhy) : null, ' ', h('button', { class: 'link', style: 'font-size:.76rem;padding:0', onclick: () => { delete r.typeBy; delete r.typeWhy; touch(s); render(); } }, 'Make it mine')) : null),
      h('td', null, h('input', { class: 'inp p', type: 'number', step: 'any', value: r.pts, 'aria-label': 'Points for row ' + (i + 1), onchange: e => { r.pts = normPts(e.target.value); touch(s); render(); } })),
      h('td', null, h('button', { class: 'icon', 'aria-label': 'Remove row ' + (i + 1), title: 'Remove row', onclick: () => { s.rows.splice(i, 1); touch(s); render(); } }, '×'))));
  });
  const bar = (t, c) => h('div', { class: 'ibar' }, h('span', null, t), h('span', null, h('i', { style: 'width:' + Math.max(1, 100 * (f.tc[t] || 0) / n) + '%;background:' + c })), h('span', null, f.tc[t] || 0));
  return [
    h('datalist', { id: 'inTypes' }, TYPES.map(t => h('option', { value: t }))),
    h('section', { class: 'card' }, h('h2', null, 'What the page measured'), h('p', { class: 'hint' }, 'Each row is checked against the Rubric Garden house rules: one check per row, no judgement words, no scoring words, a type and points on every row, no near-repeats.'),
      h('div', { class: 'itiles' }, tile(n, 'rows'), tile(f.pts, 'points on the table'), tile(f.neg, 'negative rows'), tile(f.flagged, 'rows with a flag', f.flagged > 0)),
      h('div', { style: 'max-width:28rem' }, bar('Explicit', TCOL.Explicit), bar('Implicit', TCOL.Implicit), bar('Taste', TCOL.Taste), f.tc['No type'] ? bar('No type', '#9a8aa0') : null),
      h('div', { class: 'row' }, h('h3', { style: 'margin:0' }, 'Row by row'), h('span', { class: 'hint' }, 'You can fix small things here. Bigger changes belong in your notes.' + (s.rows.some(r => r.typeBy === 'claude') ? ' ' + s.rows.filter(r => r.typeBy === 'claude').length + ' types were filled in by Claude (dashed lilac). Change one, or press Make it mine, and it becomes yours.' : '')), h('span', { class: 'grow' }), h('label', { class: 'ichk', style: 'padding:0' }, h('input', { type: 'checkbox', checked: IN.only, onchange: e => { IN.only = e.target.checked; render(); } }), h('span', null, 'Only show flagged'))),
      h('div', { class: 'itw' }, h('table', null, h('thead', null, h('tr', null, h('th', null, '#'), h('th', null, 'Row'), h('th', null, 'Type'), h('th', null, 'Pts'), h('th', null, h('span', { class: 'sr' }, 'Remove')))), body), body.firstChild ? null : h('p', { class: 'empty', style: 'padding:0 1rem' }, 'No row is flagged.'))),
    h('div', { class: 'grid2' }, h('section', { class: 'card' }, h('h2', null, 'Your checklist'), h('p', { class: 'hint' }, 'Tick what holds. Anything left unticked is listed in the feedback for the expert.'), checklist(R_CHECKS, s.rChk, s)),
      h('section', { class: 'card' }, aiBlock('rubric', 'the rows against the house rules'))),
    verdictCard(s, 'rVerdict', 'rNotes', 'rubric'),
    h('div', { class: 'row' }, h('span', { class: 'grow' }), h('button', { class: 'btn', onclick: () => go('fit') }, 'Next: how they fit'))
  ];
}

/* ---------- step 4: the two together ---------- */
function stepFit(s) {
  if (!s.prompt.trim() || !s.rows.length) return h('section', { class: 'card' }, h('h2', null, 'Needs both parts'), h('p', null, 'This step compares the prompt with the rubric, so it needs both. Add the missing part on the Plug in step.'));
  const f = fitFacts(s);
  return [
    contraCard(s),
    h('section', { class: 'card' }, h('h2', null, 'How the rubric sits on the prompt'), h('p', { class: 'hint' }, 'Each row is matched to the sentence it shares the most words with. That is a guess from wording, so a row can be matched wrongly or not at all. Use it to spot likely gaps, then check them yourself.'),
      h('div', { class: 'itiles' }, tile(f.covered + ' of ' + f.sents.length, 'sentences with a matching row'), tile(f.bare.length, 'asks with no matching row', f.bare.length > 0), tile(f.loose.length, 'rows that match no sentence', f.loose.length > 0)),
      h('h3', null, 'Sentence by sentence'),
      f.sents.map(x => h('div', { class: 'isent' }, h('span', { class: 'num' }, x.i + 1), x.t, ' ', x.rows.length ? h('span', { class: 'iflag info', title: x.rows.map(n => 'Row ' + (n + 1) + ': ' + s.rows[n].text).join('\n') }, x.rows.length + ' row' + (x.rows.length > 1 ? 's: ' : ': ') + x.rows.slice(0, 8).map(n => n + 1).join(', ') + (x.rows.length > 8 ? '…' : '')) : ASK.test(x.t) ? h('span', { class: 'iflag' }, 'asks for something, no matching row') : null)),
      f.loose.length ? [h('h3', null, 'Rows that match no sentence'), f.loose.slice(0, 80).map(n => h('div', { class: 'isent' }, h('span', { class: 'num' }, n + 1), s.rows[n].text, ' ', h('span', { class: 'iflag info' }, s.rows[n].type || 'no type')))] : null),
    h('section', { class: 'card' }, aiBlock('fit', 'the prompt next to the rows')),
    h('div', { class: 'row' }, h('span', { class: 'grow' }), h('button', { class: 'btn', onclick: () => go('decide') }, 'Next: decide and bring in'))
  ];
}

/* ---------- step 5: decide and hand off ---------- */
function feedback(s) {
  const L = ['Feedback on "' + (s.title || 'your submission') + '"' + (s.expert ? ' for ' + s.expert : ''), ''];
  const part = (name, v, notes, checks, store, ais) => {
    L.push(name + ': ' + (v === 'ok' ? 'approved' : v === 'changes' ? 'needs changes' : 'not decided yet')); if (notes.trim()) L.push(notes.trim());
    const open = checks.filter(c => !store[c[0]]).map(c => c[1]); if (open.length && v !== 'ok') { L.push('Not yet met:'); open.forEach(o => L.push(' - ' + o)); }
    const pts = ais.flatMap(k => (s.ai[k] ? s.ai[k].list : [])); if (pts.length) { L.push('Points to look at:'); pts.forEach(x => L.push(' - ' + (x.row ? 'Row ' + x.row + ': ' : '') + x.issue + (x.fix ? ' Suggested: ' + x.fix : ''))); }
    L.push('');
  };
  part('Prompt', s.pVerdict, s.pNotes, P_CHECKS, s.pChk, ['prompt']);
  { const ks = sentKeys(s.prompt), ss = splitSents(s.prompt), ml = []; ss.forEach((x, i) => { const m = markOf(s, ks[i]); if (!m) return; const tags = [m.st ? 'struck through, suggest removing' : '', m.q ? 'quarantined, held out for now' : '', m.hl && !m.st && !m.q && !m.c ? 'highlighted' : ''].filter(Boolean).join('; '); ml.push(' - Sentence ' + (i + 1) + (tags ? ' (' + tags + ')' : '') + ': "' + clip(x, 160) + '"' + (m.c ? ' Comment: ' + m.c : '')); }); if (ml.length) { L.splice(L.length - 1, 0, 'Sentences marked in the prompt:', ...ml); } }
  part('Rubric', s.rVerdict, s.rNotes, R_CHECKS, s.rChk, ['rubric', 'fit']);
  { const C = contraNow(s); if (C.length) { L.push('Contradictions to resolve:'); C.forEach(c => L.push(' - ' + c.a.lab[0].toUpperCase() + c.a.lab.slice(1) + ' and ' + c.b.lab + ': ' + c.x.why + (c.x.fix ? ' ' + c.x.fix : ''))); L.push(''); } }
  if (s.rows.length) { const f = rubricFacts(s.rows); const fl = s.rows.map((r, i) => [i, f.flags[i]]).filter(x => x[1].length); if (fl.length) { L.push('Rows flagged by the house-rule checks:'); fl.slice(0, 60).forEach(([i, x]) => L.push(' - Row ' + (i + 1) + ': ' + x.join(', '))); if (fl.length > 60) L.push(' - and ' + (fl.length - 60) + ' more'); } }
  return L.join(NL).trim();
}
async function saveFile(filename, text) {
  if (CAP.downloads) { try { await CAP.downloads.save({ filename, data: new Blob([text]) }); toast('Saved ' + filename + '.'); return true; } catch (e) { if (e && e.code === 'declined') return false; } }
  try { const a = h('a', { href: URL.createObjectURL(new Blob([text])), download: filename }); document.body.append(a); a.click(); a.remove(); return true; } catch (e) { toast('This view cannot save files. Use Copy instead.'); return false; }
}
async function copy(t, msg) { try { await navigator.clipboard.writeText(t); toast(msg); } catch (e) { toast('Copying is blocked in this view.'); } }
const stem = s => (s.title || 'submission').replace(/[^A-Za-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 40).toLowerCase() || 'submission';
const csvCell = v => { v = String(v == null ? '' : v); return /[",\n\r]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v; };
const rowsCsv = (s, sep) => [['#', 'Criterion', 'Type', 'Points'], ...s.rows.map((r, i) => [i + 1, r.text, r.type, r.pts])].map(a => a.map(v => sep === ',' ? csvCell(v) : String(v == null ? '' : v).replace(/[\t\n\r]+/g, ' ')).join(sep)).join('\r\n');
const subName = s => (s.title || 'Expert submission') + (s.expert ? ' (' + s.expert + ')' : '');
function integrate(s, pid) {
  let p = pid === 'new' ? null : S.projects[pid];
  if (!p) { p = newProject(subName(s)); const from = P(); if (from && from.id !== 'example') { p.rules = from.rules; p.samples = from.samples; } S.projects[p.id] = p; S.order = [...S.order.filter(x => x !== 'example'), p.id, 'example']; }
  const pr = (s.keepQ ? s.prompt : promptWithout(s)).trim();
  if (pr && !p.prompt.trim()) p.prompt = pr;
  else if (pr && p.prompt.trim() !== pr) { const src = { id: 'sx' + s.id, name: 'Expert prompt: ' + (s.title || s.expert || 'submission'), text: pr.slice(0, 80000) }; const i = p.sources.findIndex(x => x.id === src.id); if (i >= 0) p.sources.splice(i, 1, src); else p.sources.push(src); }
  const have = new Set(p.rows.map(r => r.text.trim().toLowerCase())); const now = Date.now(); let added = 0, c = (p.nchunk || 1) - 1, inC = p.rows.filter(r => (r.c || 0) === c).length;
  for (const r of s.rows) {
    const text = asciiClean(r.text); if (!text || have.has(text.toLowerCase())) continue; have.add(text.toLowerCase()); if (inC >= 40) { c++; inC = 0; p.nchunk = c + 1; }
    p.rows.push({ id: uid('r') + added, text, type: TYPES.includes(r.type) ? r.type : 'Explicit', neg: +r.pts < 0, pts: r.pts === '' || r.pts == null ? 1 : +r.pts, why: '', check: '', ref: null, src: s.expert ? 'Expert: ' + s.expert : 'Expert intake', sent: '', sk: [], t: now + added, u: now + added, c }); inC++; added++;
  }
  p.updated = Date.now(); S.cur = p.id; S.sel = null; S.src = 'prompt'; saveLocal(); markAll(p.id);
  s.handed = Date.now(); s.handedTo = p.name; touch(s); setTab('rubric');
  toast(added + ' row' + (added === 1 ? '' : 's') + ' added to "' + p.name + '"' + (s.rows.length - added ? ', ' + (s.rows.length - added) + ' skipped as already there' : '') + '.');
}
function toLibrary(s) {
  libAdd([libNew(subName(s), s.rows.map((r, i) => ({ id: uid('x') + i, text: r.text, type: r.type || '', pts: r.pts, extra: {} })), { file: 'Expert intake', how: s.expert ? 'Rubric from ' + s.expert : 'Rubric from an expert' })]);
  if (!s.handed) { s.handed = Date.now(); s.handedTo = 'the Rubric library'; touch(s); } setTab('library');
}
function stepDecide(s) {
  const ready = s.pVerdict === 'ok' && s.rVerdict === 'ok'; const can = ready || s.force; const fb = feedback(s);
  const line = (lab, v) => h('div', { class: 'row', style: 'margin-top:.3rem' }, h('b', { style: 'width:5rem' }, lab), h('span', { class: 'stchip ' + (v === 'ok' ? 'st-final' : v === 'changes' ? 'st-rev' : 'st-new') }, v === 'ok' ? 'Approved' : v === 'changes' ? 'Needs changes' : 'Not decided'));
  const untyped = s.rows.filter(r => !TYPES.includes(r.type)).length;
  const projs = S.order.filter(id => id !== 'example' && S.projects[id]);
  const target = h('select', { class: 'inp', 'aria-label': 'Project to add to' }, projs.map(id => h('option', { value: id, selected: id === S.cur }, S.projects[id].name + ' (' + S.projects[id].rows.length + ' rows)')), h('option', { value: 'new', selected: !projs.length }, 'A new project named after this submission'));
  return [
    h('div', { class: 'grid2' },
      h('section', { class: 'card' }, h('h2', null, 'Where this submission stands'), line('Prompt', s.pVerdict), line('Rubric', s.rVerdict),
        h('p', { class: 'hint', style: 'margin-top:.7rem' }, ready ? 'Both parts are approved, so it is ready to join the big project.' : 'The hand-off opens once you approve both the prompt and the rubric. Send the feedback to the expert and re-check what comes back.'),
        s.handed ? h('div', { class: 'tip' }, 'Handed off' + (s.handedTo ? ' to "' + s.handedTo + '"' : '') + ' on ' + new Date(s.handed).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' }) + '. ', h('button', { class: 'link', onclick: () => { s.handed = 0; touch(s); render(); } }, 'Undo')) : null),
      h('section', { class: 'card' }, h('h2', null, 'Feedback for the expert'), h('p', { class: 'hint' }, 'Built from your verdicts, notes, unticked checklist items, the points from Claude you kept, and the house-rule flags.'), h('pre', { class: 'ifb', tabindex: 0 }, fb),
        h('div', { class: 'row' }, h('button', { class: 'btn sm', onclick: () => copy(fb, 'Feedback copied.') }, 'Copy feedback'), h('button', { class: 'btn sm ghost', onclick: () => saveFile(stem(s) + '-feedback.txt', fb) }, 'Download')))),
    h('section', { class: 'card' }, h('h2', null, 'Bring it into the big project', can ? null : h('span', { class: 'stchip st-rev' }, 'locked')),
      h('p', { class: 'hint' }, 'Rows are added to the project you pick and show up on its My rubric tab, marked as coming from this expert. Rows already in that project with the same wording are skipped. If the project has no prompt yet, this prompt becomes its prompt. Otherwise it is added as a second document you can click through on the Draft tab.'),
      h('div', { class: 'row' }, h('label', { class: 'ilab' }, 'Project', target), h('button', { class: 'btn', disabled: !can || !s.rows.length && !s.prompt.trim(), onclick: () => integrate(s, target.value) }, 'Add to this project'), h('button', { class: 'btn ghost', disabled: !can || !s.rows.length, onclick: () => toLibrary(s) }, 'Add the rubric to the Rubric library')),
      markCounts(s).q ? h('div', { class: 'tip' }, markCounts(s).q + ' sentence' + (markCounts(s).q > 1 ? 's are' : ' is') + ' quarantined. ', h('label', { class: 'ichk', style: 'display:inline-flex;padding:0;vertical-align:middle' }, h('input', { type: 'checkbox', checked: !s.keepQ, onchange: e => { s.keepQ = !e.target.checked; touch(s); render(); } }), h('span', null, 'Leave quarantined sentences out of the prompt that goes into the project')), ' The submission keeps the full text either way.') : null,
      untyped ? h('div', { class: 'tip' }, untyped + ' row' + (untyped > 1 ? 's have' : ' has') + ' no valid type. Rubric Garden needs one on every row, so ' + (untyped > 1 ? 'they' : 'it') + ' will arrive as Explicit. Set the type on the Rubric step first if that is wrong.') : null,
      h('div', { class: 'row' }, h('button', { class: 'btn ghost', disabled: !can || !s.rows.length, onclick: () => saveFile(stem(s) + '-rubric.csv', '﻿' + rowsCsv(s, ',')) }, 'Rubric as CSV'), h('button', { class: 'btn ghost', disabled: !can || !s.rows.length, onclick: () => copy(rowsCsv(s, '\t'), 'Rows copied. Paste them into a sheet.') }, 'Copy rows'),
        ready ? null : h('label', { class: 'ichk', style: 'padding:0' }, h('input', { type: 'checkbox', checked: !!s.force, onchange: e => { s.force = e.target.checked; touch(s); render(); } }), h('span', null, 'Hand off anyway'))),
      h('p', { class: 'hint' }, 'The rows arrive without links to prompt sentences, because those links are made on the Draft tab. On the Map tab they sit under "Not tied to a sentence".'))
  ];
}

/* ---------- home: the pipeline ---------- */
function renderHome() {
  const all = IN.order.map(id => IN.subs[id]).filter(Boolean); const n = k => all.filter(s => status(s)[2] === k).length;
  const pick = h('input', { type: 'file', accept: '.json', class: 'sr', onchange: async e => { const f = e.target.files[0]; e.target.value = ''; if (!f) return; try { const o = JSON.parse(await f.text()); if (!o || o.app !== 'rubric-intake' || !o.subs) throw 0; let k = 0; for (const [id, s] of Object.entries(o.subs)) if (!IN.subs[id]) { IN.subs[id] = s; IN.order.push(id); k++; } save(); render(); toast(k + ' submission' + (k === 1 ? '' : 's') + ' added from the backup.'); } catch (x) { toast('That file is not a backup from this page.'); } } });
  return [
    h('div', { class: 'ipipe' }, [['new', 'Received'], ['rev', 'In review'], ['chg', 'Changes requested'], ['ok', 'Approved'], ['done', 'Handed off']].map(([k, l]) => h('div', { class: 'istat' }, h('b', null, n(k)), l))),
    h('section', { class: 'card' }, h('h2', null, 'Expert submissions', h('span', { class: 'grow' }), h('button', { class: 'btn sm', onclick: newSub }, 'New submission'), all.length ? h('button', { class: 'btn sm ghost', onclick: () => saveFile('rubric-intake-backup.json', JSON.stringify({ app: 'rubric-intake', v: 1, subs: IN.subs })) }, 'Download backup') : null, h('label', { class: 'btn sm ghost' }, 'Open a backup', pick)),
      h('p', { class: 'hint' }, 'One submission is one expert’s prompt plus the rubric they wrote for it. Each goes through the same path: plug in, check the prompt, check the rubric, check how they fit, then decide and bring it into a project.'),
      all.length ? h('div', { class: 'isubs' }, all.map(s => { const st = status(s); return h('button', { class: 'isub', onclick: () => { IN.cur = s.id; IN.step = 'plug'; IN.only = false; render(); window.scrollTo(0, 0); } }, h('span', { class: 'stchip ' + st[1] }, st[0]), h('b', null, s.title || 'Untitled submission'), h('span', { class: 'f' }, (s.expert || 'No expert named') + ' · ' + s.rows.length + ' rows · ' + splitSents(s.prompt).length + ' sentences')); }))
        : h('div', null, h('p', { class: 'empty' }, 'No submissions yet.'), h('div', { class: 'row' }, h('button', { class: 'btn', onclick: newSub }, 'Add the first submission')))),
    h('p', { class: 'privacy' }, h('span', { id: 'inSave' }), ' When you ask Claude for a read, the page sends it the prompt and rubric rows of that submission.')
  ];
}

/* ---------- frame ---------- */
const STEPS = [['plug', 'Plug in'], ['prompt', 'Prompt'], ['rubric', 'Rubric'], ['fit', 'Fit'], ['decide', 'Decide and bring in']];
function go(k) { IN.step = k; IN.only = false; render(); window.scrollTo(0, 0); }
function stepMark(s, k) { const v = k === 'prompt' ? s.pVerdict : k === 'rubric' ? s.rVerdict : k === 'plug' ? (s.prompt.trim() && s.rows.length ? 'ok' : '') : k === 'decide' ? (s.handed ? 'ok' : '') : ''; return v === 'ok' ? ' ok' : v === 'changes' ? ' bad' : ''; }
function renderSteps() { const s = cur(), el = $('#inSteps'); if (!s || !el) return; el.replaceChildren(...STEPS.map(([k, l], i) => h('button', { class: IN.step === k ? 'on' : '', 'aria-current': IN.step === k ? 'step' : null, onclick: () => go(k) }, h('span', { class: 'inum' + stepMark(s, k) }, i + 1), l))); }
const band = () => h('div', { class: 'wfband' }, h('b', null, 'Project Integration Workflow'), h('span', null, 'A separate track from drafting. Vet an expert\u2019s prompt and rubric on their own, then bring them into a project.'));
function render() {
  const m = $('#tab-intake'), s = cur(); if (!m) return; sync();
  if (!s) { IN.cur = null; m.replaceChildren(band(), ...renderHome().flat(Infinity).filter(Boolean)); note(); return; }
  const st = status(s); const body = ({ plug: stepPlug, prompt: stepPrompt, rubric: stepRubric, fit: stepFit, decide: stepDecide })[IN.step](s);
  m.replaceChildren(band(),
    h('div', { class: 'row', style: 'margin:0 0 .6rem' }, h('button', { class: 'link', onclick: () => { IN.cur = null; render(); } }, '← All submissions'), h('h2', { style: 'margin:0' }, s.title || 'Untitled submission'), h('span', { class: 'stchip ' + st[1] }, st[0]), h('span', { class: 'grow' }),
      h('button', { class: 'btn sm ghost danger', onclick: e => { const b = e.currentTarget; if (b.dataset.sure) { delete IN.subs[s.id]; IN.order = IN.order.filter(x => x !== s.id); IN.deleted.push(s.id); IN.dirty.delete(s.id); IN.cur = null; save(); if (col() && IN.ready) dbSet('intakeindex', index()).then(() => { IN.remote = index(); }).catch(() => { }); render(); toast('Submission deleted.'); } else { b.dataset.sure = 1; b.textContent = 'Press again to delete'; setTimeout(() => { if (b.isConnected) { delete b.dataset.sure; b.textContent = 'Delete'; } }, 3500); } } }, 'Delete')),
    h('nav', { class: 'isteps', id: 'inSteps', 'aria-label': 'Steps' }), h('section', { class: 'istep' }, body));
  renderSteps();
}
load(); window.renderIntake = render;
})();
