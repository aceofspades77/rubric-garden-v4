/* Rubric Garden: the Iteration Lab tab. Loaded by index.html, which supplies Claude (CAP), the account store (DBX) and the word diff it uses.
   One rule runs through this file: text the user wrote is only ever changed by the user, or by a Claude suggestion the user accepted. Every change is logged. */
(function () {
'use strict';
document.head.append(Object.assign(document.createElement('style'), { textContent: `
#tab-iterate>.card,#tab-iterate>.grid2{margin-bottom:1rem} #tab-iterate .card{border-color:rgba(181,230,208,.95)}
.itband{display:flex;flex-wrap:wrap;align-items:baseline;gap:.2rem .9rem;margin-bottom:1rem;padding:.7rem 1.1rem;border-radius:20px;color:#fff;background:linear-gradient(120deg,#14614a,#1f9d78 55%,#55b896);border:1px solid rgba(255,255,255,.55);box-shadow:inset 0 1px 0 rgba(255,255,255,.45),0 14px 30px -16px rgba(20,97,74,.75)} .itband b{font-family:var(--display);font-size:1.2rem;letter-spacing:-.01em} .itband span{font-size:.9rem;opacity:.97}
.tsteps{display:flex;gap:.3rem;overflow-x:auto;padding:.2rem;margin-bottom:1rem}
.tsteps button{flex:none;display:flex;align-items:center;gap:.45rem;border:1px solid transparent;background:none;border-radius:99px;padding:.4rem .95rem;cursor:pointer;font-family:var(--display);font-weight:500;color:var(--ink2);white-space:nowrap;transition:background .25s}
.tsteps button:hover{background:rgba(255,255,255,.5)} .tsteps button.on{background:var(--glass-hi);border-color:rgba(255,255,255,.92);color:var(--ta-ink);box-shadow:var(--lift)}
.tnum{display:inline-grid;place-items:center;min-width:1.5rem;height:1.5rem;border-radius:99px;background:rgba(31,157,120,.18);font-size:.82rem;font-weight:700;padding:0 .3rem} .on .tnum{background:linear-gradient(135deg,#55b896,#1f9d78);color:#fff} .tnum.cl{background:var(--im-bg);color:var(--im-ink);border:1px dashed var(--im)}
.tstep>.card,.tstep>.grid2{margin-bottom:1rem} .tstep.in{animation:tabIn .35s cubic-bezier(.22,.8,.3,1) backwards}
.ttiles{display:grid;grid-template-columns:repeat(auto-fit,minmax(9.5rem,1fr));gap:.6rem;margin:.6rem 0}
.ttile{background:rgba(255,255,255,.56);border:1px solid rgba(255,255,255,.85);border-radius:16px;padding:.5rem .7rem} .ttile b{display:block;font-family:var(--display);font-size:1.45rem;line-height:1.15;font-variant-numeric:tabular-nums} .ttile span{font-size:.82rem;color:var(--ink2)}
.ttile.warn{background:var(--ng-bg)} .ttile.warn b{color:var(--ng-ink)} .ttile.good{background:var(--ta-bg)} .ttile.good b{color:var(--ta-ink)}
.tcards{display:grid;grid-template-columns:repeat(auto-fill,minmax(18rem,1fr));gap:.7rem;margin-top:.8rem}
.tcard{display:flex;flex-direction:column;align-items:flex-start;gap:.3rem;text-align:left;border:1px solid rgba(255,255,255,.85);background:rgba(255,255,255,.56);border-radius:20px;padding:.75rem .9rem;cursor:pointer;box-shadow:var(--lift)} .tcard:hover{background:rgba(255,255,255,.85)} .tcard b{font-family:var(--display);font-size:1.05rem;overflow-wrap:anywhere} .tcard .f{font-size:.84rem;color:var(--ink2)}
.tfl{font-size:.88rem;color:var(--ink2);display:grid;gap:.2rem}
/* who wrote it. Yours: rose, solid edge. Claude: lilac, dashed edge, a spark and the word Claude. Never colour alone. */
.who{display:inline-flex;align-items:center;gap:.25rem;font-size:.74rem;font-weight:700;border-radius:99px;padding:.06rem .6rem;white-space:nowrap;vertical-align:middle}
.who.me{background:var(--accent-soft);color:var(--accent-deep);border:1px solid rgba(173,89,103,.4)} .who.cl,.who.bo{background:var(--im-bg);color:var(--im-ink);border:1px dashed var(--im)} .who.mute{background:rgba(255,255,255,.6);color:var(--ink2);border:1px solid rgba(170,100,110,.22)}
.wholeg{display:flex;flex-wrap:wrap;gap:.4rem 1rem;align-items:center;font-size:.86rem;color:var(--ink2);margin:.5rem 0}
.sg{display:grid;grid-template-columns:2.6rem minmax(0,1fr) auto;gap:.2rem .6rem;align-items:start;padding:.45rem .6rem;margin:.3rem 0;border-radius:12px;background:rgba(255,255,255,.55);border:1px solid rgba(255,255,255,.85);border-left:5px solid #c9828a}
.sg.cl{border-left:5px dashed var(--im)} .sg.para{margin-top:1.1rem} .sg.gone{opacity:.75} .sg.gone .stx{text-decoration:line-through;color:var(--ink2)}
.sg .sn{font-size:.8rem;color:var(--ink2);font-variant-numeric:tabular-nums;font-weight:700;padding-top:.15rem} .stx{overflow-wrap:anywhere;white-space:pre-wrap} .stx.cl{text-decoration:underline dotted var(--im) 2px;text-underline-offset:5px}
.sacts{display:flex;gap:.15rem;flex-wrap:wrap;justify-content:flex-end} .sacts .link{font-size:.8rem;font-weight:700}
.smeta{grid-column:2/-1;display:flex;flex-wrap:wrap;gap:.3rem .5rem;align-items:center;font-size:.82rem;color:var(--ink2)}
.sug{margin:.3rem 0 .6rem 2.6rem;background:var(--im-bg);border:1.5px dashed var(--im);border-radius:14px;padding:.55rem .75rem;color:var(--im-ink)}
.sug .sh{display:flex;gap:.5rem;align-items:center;flex-wrap:wrap;font-weight:700;font-size:.88rem} .sug .sb{background:rgba(255,255,255,.85);border-radius:10px;padding:.4rem .6rem;margin:.35rem 0;color:var(--ink);overflow-wrap:anywhere;white-space:pre-wrap} .sug .sw{font-size:.88rem;margin:.15rem 0}
.sug .btn.sm{padding:.18rem .75rem} .card>.sug{margin-left:0} .sug.done{opacity:.6;border-style:dotted}
.clbox{background:var(--im-bg);border:1.5px dashed var(--im);border-radius:14px;padding:.6rem .8rem;color:var(--im-ink);margin-top:.5rem;overflow-wrap:anywhere} .clbox pre{white-space:pre-wrap;font-family:var(--body);margin:.3rem 0 0;color:var(--ink)} .clbox .ch{font-weight:700;font-size:.88rem;display:flex;gap:.5rem;align-items:center;flex-wrap:wrap}
.btn.clb{background:var(--im-bg);color:var(--im-ink);border:1px dashed var(--im);text-shadow:none;box-shadow:var(--lift)} .btn.clb:hover{background:#f3f0ff;filter:none}
.btn.yes{background:var(--ta-bg);color:var(--ta-ink);border-color:#9fdcc3;text-shadow:none;box-shadow:var(--lift)} .btn.no{background:var(--ng-bg);color:var(--ng-ink);border-color:#f3c39b;text-shadow:none;box-shadow:var(--lift)} .btn.yes.on{background:#1f9d78;color:#fff} .btn.no.on{background:#c9641c;color:#fff}
.ttw{overflow-x:auto;border-radius:18px;background:var(--glass-hi);border:var(--edge);margin-top:.6rem}
.ttw table{border-collapse:collapse;width:100%;min-width:46rem} .ttw th{text-align:left;font-family:var(--display);font-weight:500;font-size:.86rem;color:var(--ink2);padding:.5rem .55rem;border-bottom:1px solid var(--line);white-space:nowrap}
.ttw td{padding:.4rem .55rem;border-bottom:1px solid rgba(170,100,110,.14);vertical-align:top} .ttw td.num{color:var(--ink2);font-variant-numeric:tabular-nums;white-space:nowrap;font-weight:700;font-size:.85rem} .ttw td.c{text-align:center;font-variant-numeric:tabular-nums;white-space:nowrap}
.ttw tr.gone td .rt{text-decoration:line-through;color:var(--ink2)} .ttw tr.new td.num{color:var(--im-ink)}
.ttw td textarea{min-height:2.2rem;border-color:transparent;background:transparent;padding:.15rem .35rem;resize:none;overflow:hidden;field-sizing:content;box-shadow:none} .ttw td textarea:hover,.ttw td textarea:focus{border-color:var(--line);background:#fff}
.ttw td select,.ttw td .inp{padding:.15rem 1.7rem .15rem .5rem;font-size:.86rem;background-position:right .5rem center} .ttw td input.inp{padding:.15rem .4rem;width:4rem;text-align:center} .ttw td .sug{margin:.35rem 0 .2rem}
.hit{display:inline-block;font-size:.76rem;font-weight:700;border-radius:99px;padding:.06rem .6rem;white-space:nowrap} .hit.yes{background:var(--ta-bg);color:var(--ta-ink)} .hit.no{background:var(--ng-bg);color:var(--ng-ink)} .hit.partial{background:var(--butter);color:var(--butter-ink)} .hit.none{background:rgba(255,255,255,.7);color:var(--ink2)}
select.byc{border:1px dashed var(--im);background-color:var(--im-bg);color:var(--im-ink)}
.qn{background:rgba(255,255,255,.56);border:1px solid rgba(255,255,255,.85);border-left:6px solid #9a8aa0;border-radius:14px;padding:.55rem .75rem;margin-top:.5rem;overflow-wrap:anywhere} .qn.Major{border-left-color:#c9641c} .qn .qe{font-size:.9rem;color:var(--ta-ink);margin-top:.25rem}
.clog{display:grid;grid-template-columns:auto minmax(0,1fr) auto;gap:.2rem .7rem;align-items:start;padding:.5rem .1rem;border-bottom:1px solid rgba(170,100,110,.14)} .clog.undone{opacity:.55} .clog .lt{font-size:.8rem;color:var(--ink2);white-space:nowrap} .clog .lb{overflow-wrap:anywhere;font-size:.95rem}
.ofile{display:flex;gap:.6rem;align-items:baseline;padding:.25rem 0;border-bottom:1px solid rgba(170,100,110,.12);font-size:.9rem;overflow-wrap:anywhere} .ofile .sz{color:var(--ink2);font-size:.8rem;white-space:nowrap;margin-left:auto}
.spark{display:flex;align-items:flex-end;gap:.3rem;height:3.2rem;position:relative;padding:0 .2rem} .spark i{display:block;width:1.3rem;border-radius:6px 6px 2px 2px;background:linear-gradient(180deg,#c9828a,#ad5967)} .spark i.ok{background:linear-gradient(180deg,#55b896,#1f9d78)} .spark .tg{position:absolute;left:0;right:0;border-top:2px dashed var(--ta);font-size:.68rem;color:var(--ta-ink)}
.qrows{cursor:pointer;font-family:inherit} .qrows:hover{filter:brightness(.96)}
#itPop{position:fixed;z-index:45;width:min(32rem,calc(100vw - 24px));max-height:min(70vh,34rem);overflow:auto;background:linear-gradient(135deg,rgba(255,255,255,.97),rgba(255,255,255,.9));-webkit-backdrop-filter:var(--blur);backdrop-filter:var(--blur);border:var(--edge);border-radius:18px;padding:.7rem .85rem;box-shadow:var(--shadow),0 24px 60px -24px rgba(74,40,46,.6)}
#itPop h3{font-size:1rem;margin-bottom:.2rem} #itPop .prow{border-top:1px solid rgba(170,100,110,.18);padding:.45rem 0} #itPop .prow .ph{display:flex;flex-wrap:wrap;gap:.3rem .5rem;align-items:center;font-size:.85rem} #itPop .prow .pt{margin:.2rem 0;overflow-wrap:anywhere;border-left:4px solid #c9828a;padding-left:.5rem} #itPop .prow .pt.cl{border-left:4px dashed var(--im)} #itPop .prow .pt.gone{text-decoration:line-through;color:var(--ink2)} #itPop .link{font-size:.84rem}
.ttw tr.flash td{background:var(--butter);transition:background .4s}
.dprompt{line-height:1.8;white-space:pre-wrap;overflow-wrap:anywhere;background:rgba(255,255,255,.6);border-radius:14px;padding:.7rem .9rem;max-height:60vh;overflow:auto}
/* this track has its own backdrop, mint, so it reads as a different place from the lilac Integration Garden. Lilac stays reserved for Claude's words. */
body.itmode::before{background:radial-gradient(60rem 40rem at 8% -6%,#c9f0de 0,transparent 60%),radial-gradient(50rem 36rem at 96% 4%,#f6dfe6 0,transparent 60%),radial-gradient(56rem 40rem at 72% 104%,#d6eef7 0,transparent 62%),linear-gradient(160deg,#eefaf4,#e0f3ea 52%,#f6efe9)}
body.itmode .brand span{background:linear-gradient(120deg,#14614a,#1f9d78 55%,#55b896);-webkit-background-clip:text;background-clip:text;color:transparent}
#tabs button.wf.it{margin-left:.4rem;background:linear-gradient(135deg,rgba(217,245,232,.95),rgba(174,229,205,.65));border:1px solid rgba(31,157,120,.55);color:var(--ta-ink);box-shadow:inset 0 1px 0 rgba(255,255,255,.9),0 6px 14px -10px rgba(20,97,74,.6)}
#tabs button.wf.it:hover{background:linear-gradient(135deg,#eafaf2,#c4ecd9)}
#tabs button.wf.it.on,#tabs.ink button.wf.it.on{background:linear-gradient(120deg,#14614a,#1f9d78 60%,#55b896);color:#fff;border-color:rgba(255,255,255,.6);box-shadow:inset 0 1px 0 rgba(255,255,255,.45),0 10px 20px -10px rgba(20,97,74,.85)}
@media (max-width:700px){.sg{grid-template-columns:2rem minmax(0,1fr)} .sacts{grid-column:2;justify-content:flex-start} .sug{margin-left:.6rem}}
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
const clone = o => JSON.parse(JSON.stringify(o));
const NL = '\n';
const f2 = x => x == null || !isFinite(x) ? '–' : (Math.round(x * 100) / 100).toFixed(2);
const num = v => { const x = parseFloat(String(v == null ? '' : v).replace(/[^0-9.+-]/g, '')); return isFinite(x) ? x : ''; };
let toastT; function toast(m) { const t = $('#toast'); if (!t) return; t.textContent = m; t.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('on'), 5200); }
const STOP = new Set('the a an of to in on for and or is are was be by with at as each every any all that this its it from into than then has have per not no'.split(' '));
const tokset = t => new Set(String(t).toLowerCase().replace(/[^a-z0-9 ]+/g, ' ').split(/\s+/).filter(w => w.length > 1 && !STOP.has(w)));
function jaccard(a, b) { let i = 0; for (const x of a) if (b.has(x)) i++; const u = a.size + b.size - i; return u ? i / u : 0; }
const TYPES = ['Explicit', 'Implicit', 'Taste'];
const normType = v => { const t = String(v == null ? '' : v).trim(); return TYPES.find(x => x.toLowerCase() === t.toLowerCase()) || t; };
const hitOf = v => { const s = String(v == null ? '' : v).trim().toLowerCase(); return /^(y|true|met|pass|hit|1$)/.test(s) ? 'yes' : /^part/.test(s) ? 'partial' : /^(n|false|not|fail|miss|0$)/.test(s) ? 'no' : ''; };
const HITLAB = { yes: 'Yes', partial: 'Partially', no: 'No', '': 'No result' };
const SPARK = '✦';

/* ---------- state: this browser first, then the same private account store the rest of Rubric Garden uses ---------- */
const KEY = 'rubric-iterate-v1';
const IT = { tasks: {}, order: [], cur: null, step: 'round', filt: 'all', deleted: [], dirty: new Set(), n: {}, remote: null, ready: false, busy: false, syncing: false, timer: 0, seed: undefined };
const RUN = {};                       // runtime only: pictures from the model's outputs, per task
function load() { try { const o = JSON.parse(localStorage.getItem(KEY) || 'null'); if (o && o.v === 1) { IT.tasks = o.tasks || {}; IT.deleted = o.deleted || []; IT.order = (o.order || []).filter(id => IT.tasks[id]); } } catch (e) { } }
let saveT; const saveNow = () => { try { localStorage.setItem(KEY, JSON.stringify({ v: 1, tasks: IT.tasks, order: IT.order, deleted: IT.deleted.slice(-300) })); } catch (e) { } };
function save() { clearTimeout(saveT); saveT = setTimeout(saveNow, 300); }
const col = () => (typeof DBX !== 'undefined' && DBX.col) || null;
function index() {
  const items = Object.fromEntries(IT.order.filter(id => IT.tasks[id]).map(id => [id, { updated: IT.tasks[id].updated, n: IT.n[id] || 1 }]));
  for (const [id, m] of Object.entries((IT.remote && IT.remote.items) || {})) if (!items[id] && !IT.deleted.includes(id)) items[id] = m;
  return { v: 1, items, deleted: IT.deleted.slice(-300) };
}
async function flush() {
  if (!col() || !IT.ready || IT.busy) return; IT.busy = true; const ids = [...IT.dirty]; IT.dirty.clear();
  try {
    for (const id of ids) { const s = IT.tasks[id]; if (!s) continue; const t = JSON.stringify(s), n = Math.max(1, Math.ceil(t.length / 70000)); for (let k = 0; k < n; k++) await dbSet('T-' + id + '-' + k, { s: t.slice(k * 70000, (k + 1) * 70000) }); IT.n[id] = n; }
    const ix = index(); await dbSet('iterindex', ix); IT.remote = ix;
  } catch (e) { ids.forEach(i => IT.dirty.add(i)); }
  IT.busy = false; note(); if (IT.dirty.size) { clearTimeout(IT.timer); IT.timer = setTimeout(flush, 4000); }
}
async function sync() {
  if (!col() || IT.syncing || IT.ready) return; IT.syncing = true; let changed = false;
  try {
    const snap = await withTimeout(col().doc('iterindex').get(), 10000); const ix = snap.exists ? clone(snap.data()) : { items: {}, deleted: [] }; IT.remote = ix;
    IT.deleted = [...new Set([...(ix.deleted || []), ...IT.deleted])]; for (const id of IT.deleted) if (IT.tasks[id]) { delete IT.tasks[id]; changed = true; }
    for (const [id, m] of Object.entries(ix.items || {})) {
      if (IT.deleted.includes(id)) continue; const L = IT.tasks[id]; IT.n[id] = m.n || 1;
      if (!L || (m.updated || 0) > (L.updated || 0)) { const parts = []; for (let k = 0; k < (m.n || 1); k++) { const d = await col().doc('T-' + id + '-' + k).get(); parts.push(d.exists ? (d.data().s || '') : ''); } try { IT.tasks[id] = JSON.parse(parts.join('')); if (!IT.order.includes(id)) IT.order.push(id); changed = true; } catch (e) { } }
      else if ((L.updated || 0) > (m.updated || 0)) IT.dirty.add(id);
    }
    for (const id of Object.keys(IT.tasks)) if (!(ix.items || {})[id]) IT.dirty.add(id);
    IT.order = IT.order.filter(id => IT.tasks[id]); IT.ready = true; if (changed) save(); if (IT.dirty.size) flush();
  } catch (e) { }
  IT.syncing = false; if (changed) render(); else note();
}
function note() { const txt = !col() ? 'Iteration work is saved in this browser.' : !IT.ready ? 'Saved in this browser. Connecting to your account…' : IT.dirty.size || IT.busy ? 'Saving to your account…' : 'Iteration work is saved to your account.'; for (const el of document.querySelectorAll('#itSave, .itSave')) el.textContent = txt; }
const cur = () => IT.tasks[IT.cur];
const touch = t => { t.updated = Date.now(); save(); if (col()) { IT.dirty.add(t.id); clearTimeout(IT.timer); IT.timer = setTimeout(flush, 2000); note(); } };

/* ---------- the prompt as sentences. Each keeps its exact text and the exact white space after it, so an untouched prompt rebuilds character for character ---------- */
const ABB = /(?:^|[\s(])(?:e\.g|i\.e|etc|vs|Dr|Mr|Mrs|Ms|St|Fig|approx|cf)\.$/i;
function segment(text) {
  const out = []; const parts = String(text || '').replace(/\r\n?/g, '\n').split(/(\n+)/);
  for (let i = 0; i < parts.length; i += 2) {
    const line = parts[i], nl = parts[i + 1] || '';
    if (!line.trim()) { if (out.length) out[out.length - 1].sep += line + nl; continue; }
    const bits = line.split(/((?<=[.!?]["')\]]?)\s+(?=[A-Z0-9"'(\[]))/); let buf = '';
    for (let k = 0; k < bits.length; k += 2) { buf += bits[k]; const last = k + 2 >= bits.length, sp = bits[k + 1] || ''; if (!last && ABB.test(buf)) { buf += sp; continue; } out.push({ text: buf, sep: last ? nl : sp }); buf = ''; }
  }
  return out;
}
const live = t => t.segs.filter(s => !s.gone);
function joinPrompt(t) {
  const L = live(t); const lost = new Map(); let prev = null;
  for (const s of t.segs) { if (s.gone) { if (prev && /\n/.test(s.sep) && !/\n/.test(lost.get(prev) || prev.sep)) lost.set(prev, s.sep); } else prev = s; }
  return L.map((s, i) => s.text + (i === L.length - 1 ? '' : (lost.get(s) || s.sep || ' '))).join('');
}
const mkSeg = (text, sep, by, orig) => ({ id: uid('s'), text, sep, by, o: orig ? text : null, ob: orig ? by : null, gone: false });
function setPrompt(t, text) { t.segs = segment(text).map(s => mkSeg(s.text, s.sep, 'me', true)); t.base.prompt = joinPrompt(t); t.promptFrom = ''; t.sugs = t.sugs.filter(x => x.scope !== 'prompt'); }
const segState = s => s.gone ? 'gone' : s.o == null ? 'added' : s.text === s.o ? 'orig' : 'edited';

/* ---------- rubric rows ---------- */
const rowSnap = r => ({ text: r.text, pts: r.pts, type: r.type, tags: r.tags });
const mkRow = (o, by, orig) => { const r = { id: uid('r'), text: String(o.text || '').trim(), pts: o.pts === '' || o.pts == null ? '' : +o.pts, type: normType(o.type), tags: String(o.tags || ''), forms: o.forms || '', by, o: null, gone: false, res: null, exp: '', expBy: '', tri: '', triBy: '', triWhy: '', cg: null }; if (orig) r.o = rowSnap(r); if (o.hit) r.res = { hit: o.hit, got: o.got === '' || o.got == null ? gotFor(r, o.hit) : +o.got }; return r; };
function gotFor(r, hit) { const p = +r.pts || 0; return hit === 'yes' ? p : hit === 'partial' ? (p > 0 ? p / 2 : 0) : 0; }
function setRows(t, list, from) { t.rows = list.map(o => mkRow(o, 'me', true)); t.base.rows = t.rows.map(r => Object.assign(rowSnap(r), { res: r.res })); t.rubricFrom = from; t.sugs = t.sugs.filter(x => x.scope !== 'rubric'); t.assess = null; }
const act = t => t.rows.filter(r => !r.gone);
const graded = t => t.rows.filter(r => r.o);
const rowState = r => r.gone ? 'gone' : !r.o ? 'added' : (r.text === r.o.text && +r.pts === +r.o.pts && r.type === r.o.type) ? 'orig' : 'edited';
function lastScore(t, skip) { let got = 0, pos = 0, n = 0; for (const r of graded(t)) { if (skip && skip(r)) continue; const p = +r.o.pts || 0; if (p > 0) pos += p; if (r.res) { got += +r.res.got || 0; n++; } } return { got, pos, n, s: pos && n ? Math.max(0, got) / pos : null }; }
/* next round, as a range: lo = every unknown row goes against the model, hi = every unknown row goes its way */
function proj(t) {
  let lo = 0, hi = 0, pos = 0, unk = 0, pass = 0;
  for (const r of act(t)) {
    const p = +r.pts || 0; if (p > 0) pos += p; const e = r.exp || (r.res ? r.res.hit : '');
    if (!e) { unk++; if (p > 0) hi += p; else lo += p; continue; }
    const g = (!r.exp && r.res && r.o && +r.o.pts === p) ? (+r.res.got || 0) : gotFor(r, e); lo += g; hi += g; if (g > 0) pass += g;
  }
  return { lo: pos ? Math.max(0, lo) / pos : null, hi: pos ? Math.max(0, hi) / pos : null, pos, unk, pass };
}
const projText = p => p.lo == null ? '–' : Math.abs(p.hi - p.lo) < 0.005 ? f2(p.lo) : f2(p.lo) + ' to ' + f2(p.hi);

/* ---------- reading what the user plugs in ---------- */
function rowsFromGrid(F, D) {
  const lc = F.map(f => String(f).toLowerCase().trim()); const find = (re, not = []) => lc.findIndex((f, i) => re.test(f) && !not.includes(i));
  let ti = find(/^(criterion|criteria|rubric item|rubric|row|item|requirement|check|description|text|statement)$/); if (ti < 0) ti = find(/criteri|rubric|requirement|descr|statement/);
  if (ti < 0) { let bl = 0; F.forEach((_, i) => { const L = D.slice(0, 200).reduce((a, r) => a + String(r[i] || '').length, 0); if (L > bl) { bl = L; ti = i; } }); }
  if (ti < 0) return [];
  const hi = find(/hit|\bmet\b|result|verdict|passed/, [ti]); const gi = find(/impact|earned|actual|awarded|\bgot\b/, [ti, hi]);
  let pi = find(/^(score|points?|pts|weight|available points?|available|max(imum)? points?)$/, [ti, hi, gi]); if (pi < 0) pi = find(/point|pts|weight|avail|score/, [ti, hi, gi]);
  const yi = find(/^(type|rubric_type|rubric type|category|kind)$/, [ti]), gg = find(/^tags?$/), fi = find(/^forms?$/);
  return D.map(r => {
    let type = yi >= 0 ? r[yi] : ''; const forms = fi >= 0 ? String(r[fi] || '') : ''; if (!type && forms) { try { type = JSON.parse(forms).rubric_type || ''; } catch (e) { } }
    return { text: String(r[ti] == null ? '' : r[ti]).trim(), pts: pi >= 0 ? num(r[pi]) : '', type, tags: gg >= 0 ? String(r[gg] || '') : '', forms, hit: hi >= 0 ? hitOf(r[hi]) : '', got: gi >= 0 ? num(r[gi]) : '' };
  }).filter(r => r.text);
}
function rowsFromText(text) {
  const t = String(text).trim(); if (!t) return [];
  if (/^[\[{]/.test(t)) { try { const o = JSON.parse(t); const src = Array.isArray(o) ? o : o.rows || o.criteria || (o.rubric && o.rubric.rows) || []; return src.map(r => typeof r === 'string' ? { text: r } : { text: r.text || r.criterion || r.description || '', pts: num(r.pts != null ? r.pts : r.points != null ? r.points : r.score), type: r.type || r.rubric_type || '', tags: r.tags || '' }).filter(r => String(r.text).trim()); } catch (e) { } }
  const first = t.split('\n')[0]; const delim = /\t/.test(first) ? '\t' : (first.split(',').length >= 2 && /criteri|rubric|row|type|points|pts|item|score/i.test(first)) ? ',' : '';
  if (delim) { const g = Papa.parse(t, { delimiter: delim, skipEmptyLines: 'greedy' }).data; if (g.length > 1) { const rows = rowsFromGrid(g[0], g.slice(1)); if (rows.length) return rows; } }
  const rows = [];
  for (let line of t.split('\n')) {
    line = line.replace(/^\s*(?:[-*•]|\(?\d{1,3}[.)]|[a-z][.)])\s+/, '').trim(); if (line.length < 4) continue;
    let pts = ''; const m = line.match(/\s*[(\[]\s*([+-]?\d+(?:\.\d+)?)\s*(?:pts?|points?)\s*[)\]]\s*$/i); if (m) { pts = +m[1]; line = line.slice(0, m.index).trim(); }
    let type = ''; const y = line.match(/^\[?(Explicit|Implicit|Taste)\]?\s*[:\-]\s*/i); if (y) { type = normType(y[1]); line = line.slice(y[0].length); }
    rows.push({ text: line, pts, type });
  }
  return rows;
}
const extOf = n => (String(n).match(/\.([A-Za-z0-9]+)$/) || ['', ''])[1].toLowerCase();
let xlsxP; const xlsxLib = () => xlsxP || (xlsxP = new Promise((res, rej) => { const s = document.createElement('script'); s.src = 'https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js'; s.onload = res; s.onerror = () => { xlsxP = null; rej(new Error('the Excel reader could not load')); }; document.head.append(s); }));
async function fileRows(file) {
  const e = extOf(file.name);
  if (e === 'xlsx' || e === 'xls' || e === 'xlsm') { await xlsxLib(); const wb = XLSX.read(await file.arrayBuffer(), { type: 'array' }); for (const n of wb.SheetNames) { const g = XLSX.utils.sheet_to_json(wb.Sheets[n], { header: 1, raw: false, defval: '' }).filter(r => r.some(v => String(v).trim())); if (g.length > 1) { const rows = rowsFromGrid(g[0].map(String), g.slice(1)); if (rows.length) return rows; } } return []; }
  const txt = (await file.text()).replace(/^﻿/, '');
  if (e === 'csv' || e === 'tsv') { const g = Papa.parse(txt, { delimiter: e === 'tsv' ? '\t' : '', skipEmptyLines: 'greedy' }).data; return g.length > 1 ? rowsFromGrid(g[0], g.slice(1)) : []; }
  return rowsFromText(txt);
}
/* the Grading Results table, copied from the report page: "#12 3 0 No <criterion> Show reasons" */
function resultsFromText(text) {
  const s = ' ' + String(text || '').replace(/\s+/g, ' ') + ' '; const out = [];
  for (const m of s.matchAll(/#\s?(\d{1,3}) (-?\d+(?:\.\d+)?) (-?\d+(?:\.\d+)?) (Yes|No|Partial(?:ly)?) (.*?)(?= Show reasons| #\s?\d{1,3} -?\d|$)/gi)) out.push({ n: +m[1], avail: +m[2], got: +m[3], hit: hitOf(m[4]), text: m[5].trim() });
  return out;
}
/* the results file the report page downloads is JSON. Its exact shape is not known here, so this looks for the list of objects that carry a criterion and a result, wherever it sits */
function resultsFromJson(o) {
  const lists = []; const walk = (v, d) => { if (!v || typeof v !== 'object' || d > 6) return; if (Array.isArray(v)) { if (v.length && v.every(x => x && typeof x === 'object' && !Array.isArray(x))) lists.push(v); v.forEach(x => walk(x, d + 1)); } else Object.values(v).forEach(x => walk(x, d + 1)); }; walk(o, 0);
  const flat = x => { const f = {}; for (const [k, v] of Object.entries(x)) { if (v && typeof v === 'object' && !Array.isArray(v)) { for (const [k2, v2] of Object.entries(v)) if (!(k2.toLowerCase() in f) && (v2 == null || typeof v2 !== 'object')) f[k2.toLowerCase()] = v2; } else if (!Array.isArray(v)) f[k.toLowerCase()] = v; } return f; };
  const pick = (f, re, ok, not) => { for (const [k, v] of Object.entries(f)) if (re.test(k) && !(not && not.test(k)) && ok(v)) return v; };
  const isN = v => v !== '' && v != null && typeof v !== 'boolean' && isFinite(+v), isS = v => typeof v === 'string' && v.trim().length > 0;
  const read = (x, i) => {
    const f = flat(x); const text = pick(f, /criteri|rubric|description|requirement|statement|^text$|^title$|^name$/, v => isS(v) && v.trim().length > 12) || '';
    let hv = pick(f, /hit|\bmet\b|passed|satisf|fulfil|achiev|verdict|result|outcome|status|^pass$/, v => typeof v === 'boolean' || (isS(v) && !!hitOf(v))); let hit = typeof hv === 'boolean' ? (hv ? 'yes' : 'no') : hitOf(hv);
    const got = pick(f, /impact|earned|actual|awarded|obtained|received|given/, isN), avail = pick(f, /avail|max|possible|weight|^points?$|^pts$|^score$/, isN, /impact|earned|actual|awarded/);
    if (!hit && got != null && avail != null) hit = +avail > 0 ? (+got >= +avail ? 'yes' : +got > 0 ? 'partial' : 'no') : (+got < 0 ? 'yes' : 'no');
    const n = pick(f, /^(#|n|no|num|number|index|idx|order|position|row)$/, v => isN(v) && +v >= 0); return { n: i + 1, k: n, avail: avail == null ? '' : +avail, got: got == null ? '' : +got, hit, text: String(text).trim() };
  };
  let best = []; for (const L of lists) { const r = L.map(read).filter(x => x.hit && (x.text || x.k != null)); if (r.length > best.length) best = r; }
  if (best.length && best.every(x => x.k != null) && !best.some(x => x.text)) { const z = best.some(x => +x.k === 0) ? 1 : 0; best.forEach(x => { x.n = +x.k + z; }); }
  return best;
}
function resultsFromAny(text) { const s = String(text || '').trim(); if (/^[\[{]/.test(s)) { try { const r = resultsFromJson(JSON.parse(s)); if (r.length) return r; } catch (e) { } } return resultsFromText(s); }
function applyResults(t, list) {
  const G = graded(t); let set = 0, odd = 0;
  for (const x of list) {
    let r = G[x.n - 1]; const hit = hitOf(x.hit); if (!hit) continue;
    if (x.text && (!r || jaccard(tokset(r.text), tokset(x.text)) < 0.3)) { const tk = tokset(x.text); let best = null, bs = 0.45; for (const q of G) { const j = jaccard(tokset(q.text), tk); if (j > bs) { bs = j; best = q; } } if (best) r = best; else if (r && String(x.text).split(' ').length > 5) odd++; }
    if (!r) continue; r.res = { hit, got: x.got === '' || x.got == null || !isFinite(+x.got) ? gotFor({ pts: r.o.pts }, hit) : +x.got }; set++;
  }
  t.base.rows = graded(t).map(r => Object.assign({}, r.o, { res: r.res })); return { set, odd };
}
/* the Task quality report: "Grader - Major", a paragraph, then "Suggested edit: ..." */
function qualityFromText(text) {
  const s = String(text || '').replace(/\r\n?/g, '\n'); const re = /(?:^|\n)[ \t]*[•\-*]?[ \t]*(Task|Grader|Environment|Style|Rubric|Prompt|Inputs?)[ \t]*[-–—:][ \t]*(Major|Minor|Critical)[ \t]*(?=\n)/gi;
  const marks = [...s.matchAll(re)]; const out = [];
  marks.forEach((m, i) => { const body = s.slice(m.index + m[0].length, i + 1 < marks.length ? marks[i + 1].index : s.length); const k = body.search(/Suggested edit\s*:/i); const issue = (k >= 0 ? body.slice(0, k) : body).replace(/\s+/g, ' ').trim(); const edit = k >= 0 ? body.slice(k).replace(/^Suggested edit\s*:/i, '').replace(/\s+/g, ' ').trim() : ''; if (issue) out.push({ target: m[1][0].toUpperCase() + m[1].slice(1).toLowerCase(), sev: /major|critical/i.test(m[2]) ? 'Major' : 'Minor', issue, edit }); });
  return out;
}
const mkQ = o => ({ id: uid('q'), target: o.target || 'Task', sev: o.sev || 'Minor', issue: String(o.issue || ''), edit: String(o.edit || ''), rows: o.rows || [], rowsBy: o.rowsBy || '', stance: '' });

/* ---------- the model's output files ---------- */
const TXT = new Set('md markdown txt json csv tsv js jsx mjs cjs ts tsx html htm css scss py r sql xml yml yaml toml ini cfg pvsm pvd qgs qml sld geojson gltf sh bat ps1 log ipynb tex svg vue env lock'.split(' '));
const PIC = new Set(['png', 'jpg', 'jpeg', 'webp', 'gif']);
const VID = new Set(['mp4', 'webm', 'mov', 'm4v', 'ogv']);
const mmss = s => Math.floor(s / 60) + ':' + String(Math.floor(s % 60)).padStart(2, '0');
const bucketOf = (t, key) => { const R = RUN[t.id] || (RUN[t.id] = { pics: [] }); const k = key === 'outs' ? 'pics' : key; return R[k] || (R[k] = []); };
/* Claude cannot watch a video, so a few still frames are taken from it in the browser and sent as pictures */
function frames(blob, n) {
  return new Promise(res => {
    const v = document.createElement('video'), url = URL.createObjectURL(blob), out = []; let i = 0, T = [], dur = 0, fin = false; v.muted = true; v.preload = 'auto'; v.playsInline = true;
    const done = () => { if (fin) return; fin = true; clearTimeout(to); try { v.removeAttribute('src'); v.load(); } catch (e) { } URL.revokeObjectURL(url); res({ out, dur }); }; const to = setTimeout(done, 15000);
    v.onloadedmetadata = () => { dur = v.duration; if (!isFinite(dur) || !dur || !v.videoWidth) { done(); return; } T = [...Array(n)].map((_, k) => dur * (k + 0.5) / n); v.currentTime = T[0]; };
    v.onseeked = () => { try { const s = Math.min(1, 1280 / v.videoWidth), c = document.createElement('canvas'); c.width = Math.round(v.videoWidth * s); c.height = Math.round(v.videoHeight * s); c.getContext('2d').drawImage(v, 0, 0, c.width, c.height); c.toBlob(bl => { if (bl) out.push({ at: T[i], blob: bl }); i++; if (i < T.length && !fin) v.currentTime = T[i]; else done(); }, 'image/jpeg', 0.85); } catch (e) { done(); } };
    v.onerror = done; v.src = url;
  });
}
const sizeLab = b => b < 1024 ? b + ' B' : b < 1048576 ? (b / 1024).toFixed(0) + ' KB' : (b / 1048576).toFixed(1) + ' MB';
async function untar(blob, gz) {
  let buf; if (gz) { if (!window.DecompressionStream) throw new Error('this browser cannot open .gz files. Unpack it first and add the folder'); buf = await new Response(blob.stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer(); } else buf = await blob.arrayBuffer();
  const u = new Uint8Array(buf), td = new TextDecoder(), str = (a, b) => td.decode(u.subarray(a, b)).replace(/\0[\s\S]*$/, ''); const out = []; let o = 0, long = null;
  while (o + 512 <= u.length) {
    const name0 = str(o, o + 100); if (!name0) break; const size = parseInt(str(o + 124, o + 136).replace(/[^0-7]/g, '') || '0', 8); const type = String.fromCharCode(u[o + 156] || 48), prefix = str(o + 345, o + 500); const body = u.subarray(o + 512, o + 512 + size);
    if (type === 'L') long = td.decode(body).replace(/\0[\s\S]*$/, ''); else if (type === 'x' || type === 'g') { const m = td.decode(body).match(/ path=([^\n]+)\n/); if (m) long = m[1]; }
    else { const name = long || (prefix ? prefix + '/' : '') + name0; long = null; if (type === '0' || type === '\0' || type === '7') out.push({ name, blob: new Blob([body]) }); }
    o += 512 + Math.ceil(size / 512) * 512;
  }
  return out;
}
/* ---------- NetCDF-4 and HDF5 grids (NASA MERRA-2 and the like). Two open-source readers load from the jsDelivr CDN when first needed: h5wasm, the full HDF5 library, and jsfive, a lighter one used if the first cannot start ---------- */
const NCX = new Set(['nc', 'nc4', 'h5', 'hdf5', 'he5', 'cdf', 'netcdf']);
const addScript = src => new Promise((res, rej) => { const s = document.createElement('script'); s.src = src; s.onload = res; s.onerror = () => rej(new Error('the NetCDF reader could not load')); document.head.append(s); });
let h5P, j5P;
const h5lib = () => h5P || (h5P = addScript('https://cdn.jsdelivr.net/npm/h5wasm@0.10.3/dist/iife/h5wasm.js').then(() => window.h5wasm.ready).then(M => ({ h5: window.h5wasm, FS: M.FS })).catch(e => { h5P = null; throw e; }));
const j5lib = () => j5P || (j5P = addScript('https://cdn.jsdelivr.net/npm/jsfive@0.4.2/dist/browser/hdf5.js').then(() => window.hdf5).catch(e => { j5P = null; throw e; }));
const ncVal = v => { if (typeof v === 'bigint') return Number(v); if (typeof v === 'string') return v.replace(/\0+$/, '').trim(); if (v && typeof v === 'object' && v.length !== undefined) { const a = Array.from(v, x => typeof x === 'bigint' ? Number(x) : typeof x === 'string' ? x.replace(/\0+$/, '') : x); return a.length === 1 ? a[0] : a; } return v; };
const ncHide = /^(_Netcdf4|_nc3_|_NCProperties|DIMENSION_LIST|REFERENCE_LIST|CLASS$|NAME$)/;
const ncNum = x => !isFinite(x) ? String(x) : Math.abs(x) >= 1e9 || (Math.abs(x) < 1e-3 && x !== 0) ? x.toExponential(3) : String(+x.toPrecision(7));
async function ncOpen(blob) {
  const buf = await blob.arrayBuffer();
  try {
    const { h5, FS } = await h5lib(); const tmp = 'g' + Date.now() + Math.random().toString(36).slice(2, 6) + '.h5'; FS.writeFile(tmp, new Uint8Array(buf)); const f = new h5.File(tmp, 'r');
    const A = o => { const out = {}; for (const [k, at] of Object.entries(o.attrs || {})) { if (ncHide.test(k)) continue; try { const v = ncVal(at.value); if (v != null) out[k] = v; } catch (e) { } } return out; };
    return { how: 'h5wasm', G: A(f), vars: f.keys().map(k => { const d = f.get(k); return d && d.shape && typeof d.slice === 'function' ? { k, shape: d.shape, dtype: String(d.dtype), at: A(d), all: () => d.value, slab: spec => d.slice(spec) } : null; }).filter(Boolean), close: () => { try { f.close(); } catch (e) { } try { FS.unlink(tmp); } catch (e) { } } };
  } catch (e1) {
    const hdf5 = await j5lib(); const f = new hdf5.File(buf, 'f'); const A = o => { const out = {}; for (const [k, v] of Object.entries(o.attrs || {})) { if (ncHide.test(k) || v == null) continue; out[k] = ncVal(v); } return out; };
    return { how: 'jsfive', G: A(f), vars: f.keys.map(k => { const d = f.get(k); return d && d.shape ? { k, shape: d.shape, dtype: String(d.dtype), at: A(d), all: () => d.value, slab: null } : null; }).filter(Boolean), close: () => { } };
  }
}
function ncTime(units, vals) {
  const m = String(units || '').match(/^\s*(second|minute|hour|day)s?\s+since\s+(\d{4})-(\d{1,2})-(\d{1,2})(?:[ T](\d{1,2}):(\d{2})(?::(\d{2}))?)?/i); if (!m || !vals.length) return null;
  const k = { second: 1e3, minute: 6e4, hour: 36e5, day: 864e5 }[m[1].toLowerCase()], t0 = Date.UTC(+m[2], +m[3] - 1, +m[4], +(m[5] || 0), +(m[6] || 0), +(m[7] || 0)); const iso = v => new Date(t0 + v * k).toISOString().slice(0, 16).replace('T', ' ');
  const step = vals.length > 1 ? (vals[1] - vals[0]) * k / 6e4 : null, even = vals.length < 3 || vals.every((v, i) => !i || Math.abs((v - vals[i - 1]) * k / 6e4 - step) < 1e-6);
  return { first: iso(vals[0]), last: iso(vals[vals.length - 1]), step, even, year: new Date(t0 + vals[0] * k).getUTCFullYear() };
}
async function ncRead(blob, name) {
  const F = await ncOpen(blob); const L = [], notes = [];
  try {
    const coords = F.vars.filter(v => v.shape.length === 1), data = F.vars.filter(v => v.shape.length !== 1), dimName = new Map(); let time = null;
    L.push('NETCDF-4 / HDF5 GRID "' + name + '" (' + sizeLab(blob.size) + '), opened and read in the page.');
    const gk = Object.keys(F.G).filter(k => !/^(history|comment|references|source|contact|identifier_product_doi_authority)$/i.test(k)).slice(0, 40);
    if (gk.length) { L.push('HEADER TEXT, as written in the file. It can be stale, so trust the coordinates below over it:'); for (const k of gk) L.push(' ' + k + ' = ' + clip(Array.isArray(F.G[k]) ? F.G[k].join(', ') : String(F.G[k]), 170)); }
    else if (F.how === 'jsfive') L.push('HEADER TEXT: not readable with the lighter reader this view fell back to. Units and long names may be missing below.');
    L.push('COORDINATES:');
    for (const c of coords) {
      if (!dimName.has(c.shape[0])) dimName.set(c.shape[0], c.k); let s = ' ' + c.k + ': ' + c.shape[0] + ' values';
      try { const v = Array.from(c.shape[0] <= 2e6 ? c.all() : [], x => typeof x === 'bigint' ? Number(x) : x); if (v.length && typeof v[0] === 'number') { const st = v.length > 1 ? v[1] - v[0] : 0, even = v.every((x, i) => !i || Math.abs(x - v[i - 1] - st) < 1e-6 * Math.max(1, Math.abs(st))); s += ', ' + ncNum(v[0]) + ' to ' + ncNum(v[v.length - 1]) + (v.length > 1 ? (even ? ', step ' + ncNum(st) : ', uneven steps') : ''); if (/time/i.test(c.k) || /since/i.test(c.at.units || '')) { const T = ncTime(c.at.units, v); if (T) { time = T; s += '; that is ' + T.first + ' to ' + T.last + ' UTC' + (T.step != null ? (T.even ? ', one value every ' + ncNum(T.step) + ' minutes' : ', uneven spacing') : ''); } } } } catch (e) { s += ' (values not read)'; }
      L.push(s + (c.at.units ? ' [' + c.at.units + ']' : '') + (c.at.long_name && c.at.long_name !== c.k ? ' (' + c.at.long_name + ')' : ''));
    }
    const t0 = Date.now(); L.push('VARIABLES (' + data.length + '). Statistics are for the first time step only, with fill values left out:');
    for (const v of data.slice(0, 150)) {
      const dims = v.shape.map(n => dimName.get(n) || n).join(', '); let s = ' ' + v.k + ' [' + dims + '] ' + v.dtype.replace(/^[<>|]/, '') + (v.at.long_name ? ', ' + String(v.at.long_name).replace(/_/g, ' ') : '') + (v.at.units ? ', units ' + v.at.units : '');
      const per = v.shape.slice(v.shape.length >= 3 ? 1 : 0).reduce((x, y) => x * y, 1), tot = v.shape.reduce((x, y) => x * y, 1);
      if (/[fiu]/.test(v.dtype) && per > 0 && per <= 6e6 && Date.now() - t0 < 25000 && (v.slab || tot <= 8e6)) {
        try {
          let arr = v.slab ? v.slab(v.shape.map((n, i) => i === 0 && v.shape.length >= 3 ? [0, 1] : [])) : v.all(); if (!v.slab && arr.length > per) arr = arr.subarray ? arr.subarray(0, per) : arr.slice(0, per);
          const fill = [v.at._FillValue, v.at.missing_value, v.at.fmissing_value].flat().filter(x => typeof x === 'number'), sc = typeof v.at.scale_factor === 'number' ? v.at.scale_factor : 1, off = typeof v.at.add_offset === 'number' ? v.at.add_offset : 0; let mn = Infinity, mx = -Infinity, sum = 0, n = 0, bad = 0;
          for (let i = 0; i < arr.length; i++) { const x = Number(arr[i]); if (!isFinite(x) || Math.abs(x) >= 1e14 || fill.includes(x)) { bad++; continue; } const y = x * sc + off; if (y < mn) mn = y; if (y > mx) mx = y; sum += y; n++; }
          s += n ? ': min ' + ncNum(mn) + ', max ' + ncNum(mx) + ', mean ' + ncNum(sum / n) + (bad ? ', ' + bad + ' fill values' : '') : ': every value in the first step is fill';
        } catch (e) { s += ': values not read'; }
      }
      L.push(s);
    }
    if (data.length > 150) L.push(' ... and ' + (data.length - 150) + ' more variables');
    const title = [F.G.Title, F.G.LongName, F.G.title, F.G.ShortName].filter(Boolean).join(' '), hm = title.match(/(\d+)[- ]?hourly/i), says = hm ? +hm[1] * 60 : /\bhourly\b/i.test(title) ? 60 : null;
    if (time && time.step != null && says && Math.abs(says - time.step) > 0.5) notes.push('the header calls this ' + (says / 60) + '-hourly, but the time coordinate advances every ' + ncNum(time.step) + ' minutes');
    const ry = String(F.G.RangeBeginningDate || F.G.time_coverage_start || '').match(/(\d{4})/); if (time && ry && +ry[1] !== time.year) notes.push('the header gives a date range starting in ' + ry[1] + ', but the time coordinate starts on ' + time.first);
    if (notes.length) L.push('HEADER CHECK: ' + notes.join('; ') + '. A solver who reads the header instead of the coordinates will mis-time the data.');
    return { text: L.join(NL), note: 'NetCDF grid: ' + data.length + ' variables' + (time ? ', ' + time.first + ' to ' + time.last + ' UTC' : '') + (notes.length ? ', header disagrees with the time coordinate' : '') + (F.how === 'jsfive' ? ', read with the lighter reader' : '') };
  } finally { F.close(); }
}
const SKIP = /(^|\/)(node_modules|\.git|__pycache__|__MACOSX|\.venv|dist\/assets)\/|(^|\/)\._|\.DS_Store$/;
async function expand(fileList) {
  const flat = [];
  for (const f of fileList) {
    const name = f.webkitRelativePath || f.name, low = name.toLowerCase();
    if (f.size > (NCX.has(extOf(name)) ? 1.4e9 : 400e6)) { flat.push({ name, blob: f, big: true }); continue; }
    try {
      if (/\.(tar\.gz|tgz)$/.test(low)) flat.push(...await untar(f, true)); else if (/\.tar$/.test(low)) flat.push(...await untar(f, false));
      else if (/\.zip$/.test(low)) { const z = await JSZip.loadAsync(f); for (const e of Object.values(z.files)) if (!e.dir && !SKIP.test(e.name)) flat.push({ name: e.name, blob: await e.async('blob') }); }
      else flat.push({ name, blob: f });
    } catch (e) { flat.push({ name, blob: f, err: (e && e.message) || 'could not be opened' }); }
  }
  return flat;
}
async function sniff(blob) { const b = new Uint8Array(await blob.slice(0, 2048).arrayBuffer()); if (!b.length) return false; let odd = 0; for (const x of b) { if (x === 0) return false; if (x < 9 || (x > 13 && x < 32)) odd++; } return odd / b.length < 0.02; }
async function readOutputs(t, fileList, key = 'outs') {
  const flat = await expand(fileList); const R = { pics: bucketOf(t, key) }; let skipped = 0, added = 0, vids = 0; t.outs = t.outs || []; const KEEP = t.outs; if (key !== 'outs') t.outs = t[key] || [];
  try {
  for (const f of flat) {
    if (SKIP.test(f.name)) { skipped++; continue; } if (t.outs.some(o => o.name === f.name)) t.outs = t.outs.filter(o => o.name !== f.name);
    const e = extOf(f.name), o = { name: f.name, size: f.blob.size, kind: 'bin', text: '', note: f.err || '' };
    try {
      if (f.big) o.note = 'too large to read here';
      else if (PIC.has(e)) { o.kind = 'pic'; if (f.blob.size < 4.5e6) R.pics.push({ name: f.name, blob: f.blob.type ? f.blob : new Blob([f.blob], { type: 'image/' + (e === 'jpg' ? 'jpeg' : e) }) }); else o.note = 'too large to send to Claude'; }
      else if (VID.has(e)) { o.kind = 'video'; if (vids++ < 8) { const fr = await frames(f.blob.type ? f.blob : new Blob([f.blob], { type: e === 'mov' ? 'video/quicktime' : 'video/' + (e === 'm4v' ? 'mp4' : e === 'ogv' ? 'ogg' : e) }), 4); if (fr.dur) o.note = mmss(fr.dur) + ' long'; if (fr.out.length) { o.frames = fr.out.length; for (const x of fr.out) R.pics.push({ name: f.name, blob: x.blob, at: x.at }); } else o.note = (o.note ? o.note + ', ' : '') + 'this browser could not open it, so no frames'; } }
      else if (NCX.has(e)) { const sig = new Uint8Array(await f.blob.slice(0, 8).arrayBuffer()); if (sig[0] === 0x89 && sig[1] === 0x48 && sig[2] === 0x44 && sig[3] === 0x46) { const r = await ncRead(f.blob, f.name.split('/').pop()); o.kind = 'text'; o.nc = 1; o.text = r.text; o.note = r.note; } else o.note = sig[0] === 0x43 && sig[1] === 0x44 && sig[2] === 0x46 ? 'classic NetCDF-3, which this page does not open' : 'not a NetCDF-4 or HDF5 file inside'; }
      else if (e === 'qgz') { const z = await JSZip.loadAsync(f.blob); const q = Object.values(z.files).find(x => /\.qgs$/i.test(x.name)); if (q) { o.kind = 'text'; o.text = await q.async('string'); o.note = 'QGIS project, opened'; } }
      else if (['db', 'sqlite', 'sqlite3', 'gpkg'].includes(e) && typeof readSqliteSchema === 'function') { const sc = await readSqliteSchema(f.blob); o.kind = 'text'; o.text = 'Tables and views found (names and columns only, no values):' + NL + sc.map(x => ' - ' + x).join(NL); o.note = sc.length + ' tables or views'; }
      else if (TXT.has(e) || (f.blob.size < 3e6 && await sniff(f.blob))) { o.kind = 'text'; o.text = (await f.blob.slice(0, 600000).text()).replace(/^﻿/, ''); }
    } catch (x) { o.note = (x && x.message) || 'could not be read'; }
    if (o.text) { const L = o.text.length; o.lines = (o.text.match(/\n/g) || []).length + 1; const keep = /readme|package\.json|report|summary|findings|\.md$/i.test(o.name) ? 16000 : e === 'csv' || e === 'tsv' ? 2500 : 7000; if (L > keep && !o.nc) o.text = o.text.slice(0, Math.floor(keep * 0.8)) + NL + '[... ' + (L - keep) + ' characters left out ...]' + NL + o.text.slice(L - Math.floor(keep * 0.2)); }
    t.outs.push(o); added++;
  }
  t.outs.sort((a, b) => a.name.localeCompare(b.name)); let tot = 0; for (const o of [...t.outs].sort((a, b) => outRank(a) - outRank(b))) { tot += o.text.length; if (tot > (key === 'outs' ? 420000 : 200000)) { o.text = ''; o.note = 'left out to stay within the size limit'; } }
  } finally { if (key !== 'outs') { t[key] = t.outs; t.outs = KEEP; } }
  return { added, skipped };
}
const outRank = o => /readme/i.test(o.name) ? 0 : o.nc ? 0.5 : /\.md$/i.test(o.name) ? 1 : /package\.json$/i.test(o.name) ? 2 : /\.(jsx?|tsx?|py|sql)$/i.test(o.name) ? 3 : o.kind === 'text' ? 4 : 5;
function outDigest(t, budget) {
  const L = ['FILES THE MODEL DELIVERED (' + t.outs.length + '):', ...t.outs.map(o => ' ' + o.name + ' (' + sizeLab(o.size) + (o.lines ? ', ' + o.lines + ' lines' : '') + (o.note ? ', ' + o.note : '') + ')')]; let used = L.join(NL).length;
  for (const o of [...t.outs].sort((a, b) => outRank(a) - outRank(b))) {
    const body = o.text || (o.picNote ? 'PICTURE, described by Claude from the image: ' + o.picNote : ''); if (!body) continue; const room = budget - used; if (room < 600) break;
    const txt = body.length > room ? body.slice(0, room - 200) + NL + '[... cut ...]' : body; L.push('', '===== ' + o.name + ' =====', txt); used += txt.length + o.name.length + 16;
  }
  return L.join(NL);
}

/* ---------- changes: every one goes through here, and every one is logged with who made it ---------- */
const D = (a, b) => typeof diffEl === 'function' ? diffEl(a, b) : h('span', null, h('del', null, a), ' ', h('ins', null, b));
/* a rewording that keeps little of the sentence reads better as plain new text than as a word-by-word diff */
const closeTo = (a, b) => { if (typeof wordDiff !== 'function') return true; const d = wordDiff(a, b); const eq = d.filter(x => x[0] === 'eq').reduce((n, x) => n + x[1].length, 0); return eq >= 0.45 * Math.max(String(a).length, String(b).length); };
const segNo = (t, s) => { const i = live(t).indexOf(s); return i >= 0 ? 'Sentence ' + (i + 1) : 'Sentence'; };
const rowNo = (t, r) => { if (!r.o) { const i = t.rows.filter(x => !x.o).indexOf(r); return 'New row ' + (i + 1); } return 'Row ' + (graded(t).indexOf(r) + 1); };
function logIt(t, e) { t.log.push(Object.assign({ id: uid('g'), at: Date.now(), round: t.round }, e)); }
const byAfterMe = o => o.by === 'me' ? 'me' : 'both';
function segEdit(t, s, text, who, x) { if (text === s.text) return; const was = { text: s.text, by: s.by, gone: s.gone }; const ref = segNo(t, s); s.text = text; s.by = who === 'me' ? (text === s.o ? s.ob : byAfterMe(s)) : who; logIt(t, { who, scope: 'prompt', kind: 'edit', tid: s.id, ref, was, before: was.text, after: text, sug: x && x.id, why: x && x.why }); }
function segGone(t, s, gone, who, x) { const was = { text: s.text, by: s.by, gone: s.gone }; const ref = segNo(t, s); s.gone = gone; logIt(t, { who, scope: 'prompt', kind: gone ? 'remove' : 'restore', tid: s.id, ref: gone ? ref : 'Sentence', was, before: gone ? s.text : '', after: gone ? '' : s.text, sug: x && x.id, why: x && x.why }); }
function segAdd(t, i, text, who, para, x) {
  const ns = mkSeg(text, '', who, false); const e = { who, scope: 'prompt', kind: 'add', tid: ns.id, was: null, before: '', after: text, sug: x && x.id, why: x && x.why };
  if (i >= 0) { const p = t.segs[i]; e.prevId = p.id; e.prevSep = p.sep; ns.sep = p.sep; p.sep = para ? '\n\n' : ' '; t.segs.splice(i + 1, 0, ns); } else { ns.sep = para ? '\n\n' : ' '; t.segs.unshift(ns); }
  e.ref = segNo(t, ns) + ' (new)'; logIt(t, e); return ns;
}
function rowEdit(t, r, patch, who, x) {
  const was = { text: r.text, pts: r.pts, type: r.type, by: r.by, gone: r.gone }; const next = Object.assign({}, was, patch); if (next.text === was.text && String(next.pts) === String(was.pts) && next.type === was.type) return;
  Object.assign(r, patch); if (patch.text != null && patch.text !== was.text) r.by = who === 'me' ? byAfterMe(r) : who;
  const d = o => o.text + '  [' + (o.pts === '' ? '?' : o.pts) + ' pts, ' + (o.type || 'no type') + ']'; logIt(t, { who, scope: 'rubric', kind: 'edit', tid: r.id, ref: rowNo(t, r), was, before: d(was), after: d(next), sug: x && x.id, why: x && x.why });
}
function rowGone(t, r, gone, who, x) { const was = { text: r.text, pts: r.pts, type: r.type, by: r.by, gone: r.gone }; r.gone = gone; logIt(t, { who, scope: 'rubric', kind: gone ? 'remove' : 'restore', tid: r.id, ref: rowNo(t, r), was, before: gone ? r.text : '', after: gone ? '' : r.text, sug: x && x.id, why: x && x.why }); }
function rowAdd(t, o, who, x) { const r = mkRow(o, who, false); if (x && x.expect) { r.exp = x.expect; r.expBy = 'claude'; } t.rows.push(r); logIt(t, { who, scope: 'rubric', kind: 'add', tid: r.id, ref: rowNo(t, r), was: null, before: '', after: r.text + '  [' + r.pts + ' pts, ' + (r.type || 'no type') + ']', sug: x && x.id, why: x && x.why }); return r; }
const canUndo = (t, e) => !e.undone && e.round === t.round && !t.log.slice(t.log.indexOf(e) + 1).some(x => x.tid === e.tid && !x.undone);
function undo(t, e) {
  const arr = e.scope === 'prompt' ? t.segs : t.rows; const i = arr.findIndex(o => o.id === e.tid); if (i < 0) return;
  if (e.kind === 'add') { arr.splice(i, 1); if (e.prevId) { const p = t.segs.find(s => s.id === e.prevId); if (p) p.sep = e.prevSep; } } else Object.assign(arr[i], e.was);
  e.undone = Date.now(); if (e.sug) { const x = t.sugs.find(s => s.id === e.sug); if (x) x.status = 'open'; } touch(t); render(); toast('Undone. The change stays in the log, marked as undone.');
}
function acceptSug(t, x, text) {
  const val = text != null ? text : x.text, who = text != null && text !== x.text ? 'both' : 'claude';
  if (x.scope === 'prompt') {
    const i = t.segs.findIndex(s => s.id === x.target);
    if (x.kind === 'insert') segAdd(t, i, val, who, x.para, x); else if (i < 0 || t.segs[i].gone) { toast('That sentence is no longer in the prompt.'); x.status = 'dismissed'; touch(t); render(); return; } else if (x.kind === 'remove') segGone(t, t.segs[i], true, 'claude', x); else segEdit(t, t.segs[i], val, who, x);
  } else {
    const r = t.rows.find(q => q.id === x.target);
    if (x.kind === 'add') rowAdd(t, { text: val, pts: x.pts === '' ? 1 : x.pts, type: x.type || 'Explicit', tags: x.tags }, who, x); else if (!r || r.gone) { toast('That row is no longer in the rubric.'); x.status = 'dismissed'; touch(t); render(); return; }
    else if (x.kind === 'drop') rowGone(t, r, true, 'claude', x); else if (x.kind === 'points') rowEdit(t, r, { pts: x.pts }, 'claude', x); else rowEdit(t, r, { text: val, pts: x.pts === '' ? r.pts : x.pts, type: x.type || r.type }, who, x);
  }
  x.status = 'accepted'; x.doneAt = Date.now(); touch(t); render();
}
function editThenAccept(t, x) {
  const ta = h('textarea', { class: 'short', 'aria-label': 'Your wording' }, x.text); let close;
  close = modal(h('div', null, h('h3', null, 'Edit Claude’s wording, then accept'), h('p', { class: 'hint' }, 'What you save here goes into your ' + (x.scope === 'prompt' ? 'prompt' : 'rubric') + ' and is logged as "Claude, edited by you".'), ta,
    h('div', { class: 'mrow' }, h('button', { class: 'btn ghost', onclick: () => close() }, 'Cancel'), h('button', { class: 'btn', onclick: () => { const v = ta.value.trim(); if (!v) return; close(); acceptSug(t, x, v); } }, 'Accept my version'))), { wide: true });
}

/* ---------- Claude. It only ever writes suggestions, notes and reads. It never writes into the prompt or the rubric. ---------- */
const STRAT = 'The user builds benchmark tasks that find where an AI model is weak. A model is given the task prompt and input files, produces output files, and a grader scores them with the rubric. The user wants the next round to score lower, but only through fair checks. Fair means each rubric row is supported by the prompt (Explicit), by what a capable specialist would do given the inputs (Implicit), or by expert judgement about quality (Taste). A row the quality reviewer calls unsupported will be struck from the task, which raises the score, so each such row must either be anchored by the prompt or dropped. Rows the model already passes show where it is strong: deepen the task there or lower the weight of mechanical rows. Rows it failed fairly show a real weakness: keep them and probe next to them. Never suggest tricks, hidden requirements, contradictory or impossible instructions, missing inputs, or vague wording meant to cause failure. Harder must mean more demanding real work.';
const HOUSE = 'House rules for rubric rows: one check per row; a plain statement that is true of a successful output; no scoring words; no judgement words (correct, proper, appropriate, reasonable, adequate); it says where to look; it checks the outcome, never a method; real numbers and names where a grader needs them; points 1 to 4, negative rows -1 to -3 and describe one specific failure. Plain ASCII.';
const TRI = { weak: 'model weakness, fair miss', contested: 'contested by the quality review', easy: 'easy pass, low signal' };
const BUSY = {}, ERR = {}, MAN = {}, CTL = {};
const aiErr = e => e && e.code === 'cancelled' ? '' : (typeof errCopy === 'function' ? errCopy(e) : 'Claude could not answer just now. Try again.');
function ctx(t, N) {
  const L = ['TASK PROMPT, written by the user. One numbered sentence per line. [NEW] or [CHANGED] marks a line that differs from the version that was graded.'];
  N.segs.forEach((s, i) => L.push('S' + (i + 1) + (segState(s) === 'added' ? ' [NEW]' : segState(s) === 'edited' ? ' [CHANGED]' : '') + ': ' + s.text));
  L.push('', 'RUBRIC, ' + N.rows.length + ' rows. Format: R<number> [points, type] row text => result in the last graded round');
  N.rows.forEach((r, i) => L.push('R' + (i + 1) + ' [' + (r.pts === '' ? '?' : r.pts) + ', ' + (r.type || 'no type') + '] ' + clip(r.text, 260) + ' => ' + (r.res ? HITLAB[r.res.hit] + ' (' + r.res.got + ' of ' + r.o.pts + ')' : r.o ? 'no result' : 'new row, not graded yet') + (r.tri ? ' {' + TRI[r.tri] + '}' : '')));
  const ls = lastScore(t); L.push('', 'LAST GRADED ROUND: normalized score ' + (t.score !== '' ? t.score : f2(ls.s)) + ' (' + ls.got + ' of ' + ls.pos + ' points). Target for the next round: under ' + t.target + '.');
  if (t.quality.length) { L.push('', 'QUALITY REVIEW NOTES from the benchmark platform:'); t.quality.forEach((q, i) => { const rn = q.rows.map(id => N.rows.findIndex(r => r.id === id) + 1).filter(Boolean); L.push('Q' + (i + 1) + ' [' + q.target + ', ' + q.sev + '] ' + q.issue + (q.edit ? ' | Reviewer suggests: ' + q.edit : '') + (rn.length ? ' | rows: ' + rn.map(n => 'R' + n).join(', ') : '') + (q.stance ? ' | THE USER ' + (q.stance === 'fix' ? 'AGREES and wants this fixed' : 'DISAGREES and wants to keep this, so anchor it in the prompt') : '')); }); }
  if ((t.ins || []).length) { L.push('', 'INPUT FILES THE MODEL IS GIVEN WITH THE PROMPT (' + t.ins.length + '):'); t.ins.forEach(o => L.push(' ' + o.name + ' (' + sizeLab(o.size) + (o.lines ? ', ' + o.lines + ' lines' : '') + (o.note ? ', ' + o.note : '') + ')' + (o.picNote ? ' | it shows: ' + o.picNote : ''))); let room = 22000; for (const o of [...t.ins].sort((x, y) => outRank(x) - outRank(y))) { if (!o.text || room < 400) continue; const s = o.text.slice(0, Math.min(o.nc ? 6500 : 1500, room)); L.push('--- start of ' + o.name + ' ---', s); room -= s.length; } }
  if ((t.refs || []).length) L.push('', 'REFERENCE MEDIA THE GRADER IS GIVEN ALONGSIDE THE RUBRIC (' + t.refs.length + '). A rubric row may point the grader at one of these by file name:', ...refLines(t));
  if (t.assess && (t.assess.pointers || []).length) { L.push('', 'WHAT THE MODEL OUTPUT FILES SHOWED (an earlier read):'); t.assess.pointers.forEach(p => L.push(' - [' + p.kind + '] ' + p.text + (p.next ? ' Next: ' + p.next : ''))); }
  if ((t.outNotes || '').trim()) L.push('', 'THE USER’S OWN NOTES ON THE OUTPUTS:', t.outNotes.trim());
  if ((t.focus || '').trim()) L.push('', 'WHAT THE USER WANTS FROM THIS ROUND, in their words (follow it):', t.focus.trim());
  for (const f of EXT.ctx) { try { const x = f(t, N); if (x && x.length) L.push('', ...x); } catch (e) { } }   /* extensions (iterate-holes.js) add their blocks here */
  return L.join(NL);
}
function loose(s) { s = String(s); const a = Math.min(...['[', '{'].map(c => { const i = s.indexOf(c); return i < 0 ? 1e9 : i; })), b = Math.max(s.lastIndexOf(']'), s.lastIndexOf('}')); return JSON.parse(s.slice(a, b + 1)); }
async function run(kind, build, apply, opts) {
  const t = cur(); if (!t || BUSY[kind]) return; const N = { segs: live(t), rows: act(t) }; const text = build(t, N);
  if (!CAP.sample) { if (CAP.sampleKnown) { MAN[kind] = { text, use: ans => { apply(t, ans, N); touch(t); } }; render(); } else toast('Still connecting to Claude. Try again in a few seconds.'); return; }
  BUSY[kind] = true; ERR[kind] = ''; render();
  try { const ans = await CAP.sample.json(text, Object.assign({ cache: false }, opts)); const n = apply(t, ans, N); touch(t); if (typeof n === 'string') toast(n); } catch (e) { ERR[kind] = aiErr(e); }
  BUSY[kind] = false; render();
}
function claudeBar(kind, label, fn, hint) {
  const m = MAN[kind]; let box = null;
  if (m) { const ta = h('textarea', { class: 'short', placeholder: 'Paste the answer here' }); box = h('div', { class: 'manual' }, 'Claude is not built into this copy. Copy the request into any AI chat, then paste its answer here.', h('div', { class: 'row' }, h('button', { class: 'btn sm', onclick: async () => { try { await navigator.clipboard.writeText(m.text); toast('Request copied.'); } catch (e) { toast('Copying is blocked in this view.'); } } }, 'Copy the request'), h('button', { class: 'btn sm ghost', onclick: () => { try { m.use(loose(ta.value)); delete MAN[kind]; render(); } catch (e) { toast('That answer could not be read. Ask for JSON only.'); } } }, 'Use the answer'), h('button', { class: 'link', onclick: () => { delete MAN[kind]; render(); } }, 'Close')), ta); }
  return h('div', null, ERR[kind] ? h('div', { class: 'errbox' }, ERR[kind]) : null, box,
    h('div', { class: 'row' }, BUSY[kind] ? [h('span', { class: 'working' }, h('span', { class: 'spin' }), typeof BUSY[kind] === 'string' ? BUSY[kind] : 'Claude is reading'), CTL[kind] ? h('button', { class: 'link', onclick: () => CTL[kind].abort() }, 'Stop') : null] : h('button', { class: 'btn clb', onclick: fn }, SPARK + ' ' + label), hint ? h('span', { class: 'hint in' }, hint) : null));
}
const mkSug = (scope, o) => Object.assign({ id: uid('x'), scope, status: 'open', at: Date.now(), text: '', why: '', basis: '', pts: '', type: '', tags: '', effect: '' }, o);
const askPrompt = () => run('prompt', (t, N) => ['You are helping a benchmark author revise a task prompt between grading rounds.', STRAT, '', ctx(t, N), '',
  'Suggest up to 12 changes to the PROMPT, most useful first. Each suggestion touches exactly one sentence: reword it, remove it, or add one new sentence after it. Useful changes: (1) state outright a deliverable or requirement that a contested rubric row depends on, so the row becomes fair; (2) fix what a quality note calls ambiguous or unsupported; (3) raise the real difficulty where the model passed easily, by asking for deeper analysis, tighter consistency between deliverables, or verification the inputs force. Keep the user’s voice and wording. Change as few words as you can. Do not reword a sentence for style unless a quality note asks for it. Do not repeat a change already marked [NEW] or [CHANGED].',
  'Reply with only a JSON array. Each item: {"op":"rewrite|insert|remove","s":<sentence number; for insert, the sentence it goes after, 0 for the very start>,"text":"<the full new sentence; empty for remove>","para":<true when an inserted sentence starts its own paragraph>,"why":"<max 30 words, plain>","basis":"<the notes or rows behind it, like Q8, R35>","effect":"fairer|harder|clearer"}'].join(NL),
  (t, ans, N) => { let k = 0; for (const a of (Array.isArray(ans) ? ans : []).slice(0, 16)) { const op = /insert|add/i.test(a.op) ? 'insert' : /remove|delete/i.test(a.op) ? 'remove' : 'rewrite'; const s = N.segs[(parseInt(a.s, 10) || 0) - 1]; const text = String(a.text || '').trim(); if ((op !== 'insert' && !s) || (op !== 'remove' && !text) || (op === 'rewrite' && text === s.text)) continue; if (t.sugs.some(x => x.status === 'open' && x.scope === 'prompt' && x.kind === op && x.target === (s ? s.id : '') && x.text === text)) continue; t.sugs.push(mkSug('prompt', { kind: op, target: s ? s.id : '', text, para: !!a.para, why: String(a.why || ''), basis: String(a.basis || ''), effect: String(a.effect || '') })); k++; } return k ? k + ' suggestion' + (k > 1 ? 's' : '') + ' from Claude. Nothing changes until you accept one.' : 'Claude had no new suggestions.'; }, { modelTier: 'complex' });
const rubricApply = (t, ans, N) => { let k = 0; for (const a of (Array.isArray(ans) ? ans : []).slice(0, 22)) { const op = /add|new/i.test(a.op) ? 'add' : /drop|remove|delete/i.test(a.op) ? 'drop' : /point|weight/i.test(a.op) ? 'points' : 'rewrite'; const r = N.rows[(parseInt(a.r, 10) || 0) - 1]; const text = String(a.text || '').trim(); const pts = num(a.points); if ((op !== 'add' && !r) || ((op === 'add' || op === 'rewrite') && !text) || (op === 'points' && (pts === '' || pts === +r.pts))) continue; if (t.sugs.some(x => x.status === 'open' && x.scope === 'rubric' && x.kind === op && x.target === (r ? r.id : '') && x.text === text)) continue; t.sugs.push(mkSug('rubric', { kind: op, target: r ? r.id : '', text, pts, type: normType(a.type), tags: String(a.tags || ''), why: String(a.why || ''), basis: String(a.basis || ''), expect: /fail/i.test(a.expect) ? 'no' : /pass/i.test(a.expect) ? 'yes' : '' })); k++; } return k ? k + ' suggestion' + (k > 1 ? 's' : '') + ' from Claude. Nothing changes until you accept one.' : 'Claude had no new suggestions.'; };
const askRubric = () => run('rubric', (t, N) => ['You are helping a benchmark author revise a grading rubric between grading rounds.', STRAT, '', HOUSE, '', ctx(t, N), '',
  'Suggest up to 16 changes to the RUBRIC, most useful first. Kinds: rewrite a row (tighten wording a grader read leniently, split a double check, fix its type); drop a row (contested with no support in the prompt, or a mechanical pass that tells nothing); change points; add a new row. New rows should probe real weaknesses: next to rows the model failed fairly, where output evidence showed shallow work, or on sentences marked [NEW] or [CHANGED]. A new Explicit row needs a prompt sentence behind it, so name that sentence in basis. For each new row give your honest guess whether this model would pass it. Where reference media would let a grader check a row that words alone leave open, say so in why and name the file, or say which picture or clip the author should add.',
  'Reply with only a JSON array. Each item: {"op":"rewrite|drop|points|add","r":<row number, 0 for add>,"text":"<full row text for rewrite and add>","points":<number>,"type":"Explicit|Implicit|Taste","tags":"<short tags for add>","why":"<max 30 words>","basis":"<like Q14, S12, R58>","expect":"pass|fail|unsure"}'].join(NL),
  rubricApply, { modelTier: 'complex' });
const askTriage = () => run('triage', (t, N) => ['You are helping a benchmark author read a grading report.', STRAT, '', ctx(t, N), '',
  'Sort the rubric rows. For every row that lost points: "weak" when the miss is fair (the prompt, the inputs or normal specialist practice support the row) or "contested" when a quality note says, or the prompt shows, that the row asks for something the task never requested. For rows that earned full points, mark only the ones that are mechanical gimmes as "easy". Also link each quality note to the rows it is about.',
  'Reply with only JSON: {"rows":[{"r":<row number>,"class":"weak|contested|easy","why":"<max 20 words>"}],"notes":[{"q":<note number>,"rows":[<row numbers>]}]}'].join(NL),
  (t, ans, N) => { let k = 0; for (const a of (ans && ans.rows) || []) { const r = N.rows[(parseInt(a.r, 10) || 0) - 1]; const c = /weak/i.test(a.class) ? 'weak' : /contest/i.test(a.class) ? 'contested' : /easy/i.test(a.class) ? 'easy' : ''; if (!r || !c || r.triBy === 'me') continue; r.tri = c; r.triBy = 'claude'; r.triWhy = String(a.why || ''); k++; } for (const a of (ans && ans.notes) || []) { const q = t.quality[(parseInt(a.q, 10) || 0) - 1]; if (!q || q.rowsBy === 'me') continue; const ids = (a.rows || []).map(n => N.rows[(parseInt(n, 10) || 0) - 1]).filter(Boolean).map(r => r.id); if (ids.length) { q.rows = ids; q.rowsBy = 'claude'; } } return 'Claude sorted ' + k + ' rows. Its labels are dashed lilac. Change any you disagree with.'; });
async function tiles(file) {
  const bmp = await createImageBitmap(file), W = bmp.width, H = bmp.height, s = W < 1100 ? 1.6 : 1, step = Math.round(W * 1.2); if (H <= step * 1.25 && s === 1) return [file]; const out = [];
  for (let y = 0; y < H; y += step - 70) { const hh = Math.min(step, H - y); const c = document.createElement('canvas'); c.width = Math.round(W * s); c.height = Math.round(hh * s); c.getContext('2d').drawImage(bmp, 0, y, W, hh, 0, 0, c.width, c.height); out.push(await new Promise(r => c.toBlob(r, 'image/png'))); if (y + hh >= H) break; }
  return out;
}
async function readShots(kind, files) {
  const t = cur(), key = 'shot' + kind; if (!CAP.sample || !CAP.images) { toast(CAP.sample ? 'This view cannot send pictures to Claude. Paste the text instead.' : 'Claude is not reachable here. Paste the text instead.'); return; }
  BUSY[key] = 'Claude is reading the screenshot'; ERR[key] = ''; render();
  try {
    const all = []; for (const f of files) all.push(...await tiles(f)); const per = Math.max(1, Math.min(CAP.images.maxCount || 4, 4)); const got = [];
    const ask = kind === 'R' ? 'These pictures are consecutive slices, top to bottom, of a screenshot of a grading results table. Its columns: row number (#N), available points, actual score impact, criterion hit (Yes, No or Partially), criterion text. Reply with only a JSON array, one object for each table row you can read clearly: {"n":<row number>,"avail":<number>,"got":<number>,"hit":"yes|no|partial","text":"<first 8 words of the criterion>"}. Skip any row you cannot read. Never guess a number.'
      : 'These pictures are consecutive slices, top to bottom, of a screenshot of a task quality report. It lists notes. Each has a label such as "Grader - Major", a paragraph, and a line starting "Suggested edit:". Reply with only a JSON array, one object per note you can read in full: {"target":"Task|Grader|Environment|Style","severity":"Major|Minor","issue":"<the paragraph, word for word>","edit":"<the suggested edit, word for word>"}. Skip a note that is cut off.';
    for (let i = 0; i < all.length; i += per) { BUSY[key] = 'Claude is reading the screenshot, part ' + (i / per + 1) + ' of ' + Math.ceil(all.length / per); render(); const a = await CAP.sample.json(ask, { images: all.slice(i, i + per), cache: false }); if (Array.isArray(a)) got.push(...a); }
    if (kind === 'R') { const seen = new Map(); for (const x of got) if (x && x.n) seen.set(+x.n, x); const r = applyResults(t, [...seen.values()]); toast(r.set + ' results read from the screenshot. Check them against the report before you rely on them.'); }
    else { const have = new Set(t.quality.map(q => q.issue.slice(0, 60))); let k = 0; for (const x of got) { const issue = String((x && x.issue) || '').trim(); if (!issue || have.has(issue.slice(0, 60))) continue; have.add(issue.slice(0, 60)); t.quality.push(mkQ({ target: x.target, sev: /major/i.test(x.severity) ? 'Major' : 'Minor', issue, edit: x.edit })); k++; } toast(k + ' notes read from the screenshot. Check the wording against the report.'); }
    touch(t);
  } catch (e) { ERR[key] = aiErr(e) || 'Stopped.'; }
  BUSY[key] = false; render();
}
const WHAT = { outs: 'output files a model produced for a task', ins: 'input files a model is given for a task', refs: 'reference pictures and video frames that a grader is given, to help grade a model\u2019s output for a task' };
async function describePics(t, key, ctl, say) {
  const list = t[key] || [], todo = bucketOf(t, key).filter(p => { const o = list.find(x => x.name === p.name); return o && !o.picNote; }).slice(0, 32); if (!todo.length || !CAP.images) return 0;
  const per = Math.max(1, Math.min(CAP.images.maxCount || 4, 5)), got = {};
  for (let i = 0; i < todo.length; i += per) {
    const g = todo.slice(i, i + per); say('Claude is looking at pictures ' + (i + 1) + ' to ' + (i + g.length) + ' of ' + todo.length);
    const a = await CAP.sample.json('These ' + g.length + ' pictures are ' + WHAT[key] + '. In order they are: ' + g.map(p => '"' + p.name + '"' + (p.at != null ? ' (a still frame at ' + mmss(p.at) + ' of this video)' : '')).join(', ') + '. For each, describe exactly what it shows: titles, axis labels and units, legends, colour scales, layout, what is drawn or plotted, anything missing or wrong. Reply with only a JSON array, one object per picture in order: {"shows":"<max 70 words>"}', { images: g.map(p => p.blob), signal: ctl && ctl.signal, cache: false });
    (Array.isArray(a) ? a : []).forEach((x, k) => { if (g[k] && x && x.shows) (got[g[k].name] = got[g[k].name] || []).push((g[k].at != null ? 'At ' + mmss(g[k].at) + ': ' : '') + String(x.shows)); });
  }
  let n = 0; for (const [name, parts] of Object.entries(got)) { const o = list.find(x => x.name === name); if (o) { o.picNote = parts.join(' '); n++; } } return n;
}
async function askPics(key) {
  const t = cur(), k = 'pics' + key; if (!t || BUSY[k]) return; if (!CAP.sample || !CAP.images) { toast(CAP.sample ? 'This view cannot send pictures to Claude.' : CAP.sampleKnown ? 'Claude is not built into this copy.' : 'Still connecting to Claude. Try again in a few seconds.'); return; }
  const ctl = CTL[k] = new AbortController(); BUSY[k] = 'Claude is opening the pictures'; ERR[k] = ''; render();
  try { const n = await describePics(t, key, ctl, m => { BUSY[k] = m; render(); }); touch(t); toast(n ? 'Claude described ' + n + ' file' + (n === 1 ? '' : 's') + '.' : 'Nothing new to describe. Pictures are not kept between visits, so add them again if they are missing.'); } catch (e) { ERR[k] = aiErr(e) || 'Stopped.'; }
  BUSY[k] = false; CTL[k] = null; render();
}
const refLines = t => (t.refs || []).map(o => ' ' + o.name + (o.cap ? ' | the author says: ' + o.cap : '') + (o.picNote ? ' | it shows: ' + o.picNote : ''));
async function assess() {
  const t = cur(); if (!t || BUSY.assess) return; if (!CAP.sample) { toast(CAP.sampleKnown ? 'Claude is not built into this copy, so the outputs cannot be assessed here.' : 'Still connecting to Claude. Try again in a few seconds.'); return; }
  const ctl = CTL.assess = new AbortController(); BUSY.assess = 'Claude is opening the files'; ERR.assess = ''; render(); const rows = act(t);
  try {
    await describePics(t, 'outs', ctl, m => { BUSY.assess = m; render(); });
    const dig = outDigest(t, 90000), per = 22; let done = 0;
    for (let i = 0; i < rows.length; i += per) {
      const batch = rows.slice(i, i + per); BUSY.assess = 'Claude is checking rows ' + (i + 1) + ' to ' + (i + batch.length) + ' of ' + rows.length; render();
      const a = await CAP.sample.json(['You are a strict, careful grader. A model was given the task below and produced the files shown. Check each rubric row against the files only. Do not give the benefit of the doubt: "met" needs evidence you can point to. A video is described from 4 still frames only, so motion, timing and anything between frames cannot be judged. 3D and other binary files are listed by name and size only. If a row depends on something you cannot see, answer "cannot_tell".', '', 'TASK PROMPT:', '"""', joinPrompt(t).slice(0, 14000), '"""', '', dig, ...((t.refs || []).length ? ['', 'REFERENCE MEDIA THE GRADER WAS GIVEN:', ...refLines(t)] : []), '', 'RUBRIC ROWS TO CHECK:', ...batch.map((r, k) => 'R' + (i + k + 1) + ' [' + r.pts + ' pts] ' + r.text), '', 'Reply with only a JSON array, one object per row: {"r":<row number>,"verdict":"met|partial|not_met|cannot_tell","evidence":"<the file and what in it shows this, max 30 words>"}'].join(NL), { signal: ctl.signal, cache: false });
      for (const x of (Array.isArray(a) ? a : [])) { const r = rows[(parseInt(x.r, 10) || 0) - 1]; if (!r) continue; const v = /not/i.test(x.verdict) ? 'no' : /part/i.test(x.verdict) ? 'partial' : /cannot|tell|unknown/i.test(x.verdict) ? '' : 'yes'; r.cg = { v, ev: String(x.evidence || '') }; done++; }
      t.assess = Object.assign(t.assess || {}, { at: Date.now(), n: done }); touch(t);
    }
    BUSY.assess = 'Claude is writing its pointers'; render();
    const N = { segs: live(t), rows };
    const p = await CAP.sample.json(['You are helping a benchmark author learn from one model run.', STRAT, '', ctx(t, N), '', 'HOW THE GRADER AND A SECOND STRICT READ COMPARE, row by row (grader / second read: evidence):', ...rows.filter(r => r.cg).map((r, i) => 'R' + (rows.indexOf(r) + 1) + ' ' + (r.res ? HITLAB[r.res.hit] : 'no result') + ' / ' + (r.cg.v ? HITLAB[r.cg.v] : 'cannot tell') + ': ' + r.cg.ev), '', dig.slice(0, 40000), '',
      'Write up to 10 pointers, most useful first. Kinds: "weakness" = something the output files show this model does poorly, with evidence; "strength" = something it does well, so rows there carry little signal; "grader" = a row where the grader gave credit that the files do not clearly support, or the reverse, so the row wording needs tightening. For each, say what to put into the next prompt, rubric or input files.',
      'Reply with only JSON: {"pointers":[{"kind":"weakness|strength|grader","text":"<max 30 words>","evidence":"<file and detail, max 25 words>","next":"<what to do next round, max 30 words>"}],"rows":[{"text":"<a new rubric row that would catch a weakness seen here>","points":<1-4>,"type":"Explicit|Implicit|Taste","why":"<max 25 words>","expect":"pass|fail|unsure"}]}'].join(NL), { signal: ctl.signal, cache: false, modelTier: 'complex' });
    t.assess.pointers = ((p && p.pointers) || []).filter(x => x && x.text).slice(0, 12).map(x => ({ id: uid('p'), kind: /strength/i.test(x.kind) ? 'strength' : /grader/i.test(x.kind) ? 'grader' : 'weakness', text: String(x.text), ev: String(x.evidence || ''), next: String(x.next || '') }));
    for (const a of ((p && p.rows) || []).slice(0, 8)) { const text = String(a.text || '').trim(); if (text && !t.sugs.some(x => x.text === text)) t.sugs.push(mkSug('rubric', { kind: 'add', target: '', text, pts: num(a.points) || 2, type: normType(a.type) || 'Implicit', why: String(a.why || ''), basis: 'Output files', expect: /fail/i.test(a.expect) ? 'no' : /pass/i.test(a.expect) ? 'yes' : '' })); }
    touch(t);
  } catch (e) { ERR.assess = aiErr(e) || 'Stopped. What Claude read so far is kept.'; }
  BUSY.assess = false; CTL.assess = null; render();
}
async function askBrief() {
  const t = cur(); if (!t || BUSY.brief) return; if (!CAP.sample) { toast(CAP.sampleKnown ? 'Claude is not built into this copy.' : 'Still connecting to Claude. Try again in a few seconds.'); return; }
  const ctl = CTL.brief = new AbortController(); BUSY.brief = 'Claude is writing the plan'; ERR.brief = ''; t.brief = { at: Date.now(), text: '' }; render(); const N = { segs: live(t), rows: act(t) }, p = proj(t);
  const ch = t.log.filter(e => e.round === t.round && !e.undone).map(e => ' - ' + e.ref + ' ' + e.kind + (e.who === 'me' ? ' (by the user)' : ' (Claude suggestion, accepted)') + ': ' + clip(e.after || e.before, 160));
  try {
    const res = await CAP.sample(['You are helping a benchmark author plan the next grading round.', STRAT, '', ctx(t, N), '', 'CHANGES MADE SO FAR THIS ROUND:', ...(ch.length ? ch : [' (none yet)']), '', 'Projected score if nothing else changes: ' + projText(p) + '. Points the model is expected to earn: ' + p.pass + ' of ' + p.pos + '.', '',
      'Write a short, plain plan with these headings, each followed by 2 to 5 short lines: WHERE THE SCORE STANDS (be honest about how far the target is and why), PROMPT (what still needs to change, naming sentences), RUBRIC (which rows to keep, tighten, drop or add, naming rows), INPUT FILES (what to add or change in the input bundle so that hard checks are fair, such as supplying data a check depends on), OUTPUT FILES (which deliverables to request by name so they can be checked), RISKS (anything that could get the task flagged as unfair). Plain text, no markdown symbols. Under 320 words.'].join(NL), { signal: ctl.signal, cache: false, modelTier: 'complex', onText: ({ text }) => { t.brief.text = text; const el = $('#itBrief'); if (el) el.textContent = text; } });
    t.brief = { at: Date.now(), text: (res && res.text) || t.brief.text }; touch(t);
  } catch (e) { ERR.brief = aiErr(e); if (!t.brief.text) t.brief = null; }
  BUSY.brief = false; CTL.brief = null; render();
}

/* ---------- small shared pieces ---------- */
const tile = (n, lab, cls) => h('div', { class: 'ttile' + (cls ? ' ' + cls : '') }, h('b', null, n), h('span', null, lab));
const whoChip = by => by === 'claude' ? h('span', { class: 'who cl' }, SPARK + ' Claude, accepted by you') : by === 'both' ? h('span', { class: 'who bo' }, SPARK + ' Claude, edited by you') : h('span', { class: 'who me' }, 'You');
const legend = () => h('div', { class: 'wholeg' }, h('span', null, h('span', { class: 'who me' }, 'You'), ' rose, solid edge: your words'), h('span', null, h('span', { class: 'who cl' }, SPARK + ' Claude'), ' lilac, dashed edge: a suggestion, or words you accepted from one'), h('span', null, 'Nothing of yours changes unless you press Accept or edit it yourself.'));
const pickFile = (accept, fn, multi) => h('input', { type: 'file', accept, multiple: multi, class: 'sr', onchange: async e => { const fs = [...e.target.files]; e.target.value = ''; if (fs.length) { try { await fn(multi ? fs : fs[0]); } catch (x) { toast(fs[0].name + ': ' + ((x && x.message) || x)); } } } });
async function saveFile(filename, text) {
  if (CAP.downloads) { try { await CAP.downloads.save({ filename, data: new Blob([text]) }); toast('Saved ' + filename + '.'); return true; } catch (e) { if (e && e.code === 'declined') return false; } }
  try { const a = h('a', { href: URL.createObjectURL(new Blob([text])), download: filename }); document.body.append(a); a.click(); a.remove(); return true; } catch (e) { toast('This view cannot save files. Use Copy instead.'); return false; }
}
async function copy(txt, msg) { try { await navigator.clipboard.writeText(txt); toast(msg); } catch (e) { toast('Copying is blocked in this view.'); } }
const stem = t => (t.title || 'task').replace(/[^A-Za-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 40).toLowerCase() || 'task';
const csvCell = v => { v = String(v == null ? '' : v); return /[",\n\r]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v; };
const formsOf = r => { let o = { attachments: [] }; try { if (r.forms) o = JSON.parse(r.forms); } catch (e) { } o.rubric_type = r.type || o.rubric_type || ''; return JSON.stringify(o); };
const rubricCsv = t => [['criterion', 'score', 'tags', 'forms'], ...act(t).map(r => [r.text, r.pts, r.tags, formsOf(r)])].map(a => a.map(csvCell).join(',')).join('\n') + '\n';
function logText(t) {
  const L = ['# Change log: ' + (t.title || 'task'), '']; const rounds = [...new Set(t.log.map(e => e.round))];
  for (const n of rounds) { L.push('## Round ' + n, ''); for (const e of t.log.filter(x => x.round === n)) { L.push('- ' + new Date(e.at).toLocaleString() + ' | ' + (e.who === 'me' ? 'You' : e.who === 'both' ? 'Claude suggestion, edited by you' : 'Claude suggestion, accepted by you') + ' | ' + e.ref + ' | ' + e.kind + (e.undone ? ' | UNDONE' : '')); if (e.before) L.push('  - before: ' + e.before); if (e.after) L.push('  - after: ' + e.after); if (e.why) L.push('  - Claude’s reason: ' + e.why); } L.push(''); }
  return L.join(NL);
}
const openSugs = (t, scope) => t.sugs.filter(x => x.status === 'open' && x.scope === scope);
function sugCard(t, x) {
  const s = x.scope === 'prompt' ? t.segs.find(q => q.id === x.target) : null, r = x.scope === 'rubric' ? t.rows.find(q => q.id === x.target) : null;
  const what = x.scope === 'prompt' ? (x.kind === 'rewrite' ? 'rewording this sentence' : x.kind === 'remove' ? 'removing this sentence' : s ? 'a new sentence after this one' + (x.para ? ', as its own paragraph' : '') : 'a new opening sentence') : (x.kind === 'rewrite' ? 'rewording this row' : x.kind === 'drop' ? 'dropping this row' : x.kind === 'points' ? 'changing the points from ' + (r ? r.pts : '?') + ' to ' + x.pts : 'a new row');
  const cur0 = s ? s.text : r ? r.text : ''; const body = x.kind === 'rewrite' ? (closeTo(cur0, x.text) ? D(cur0, x.text) : h('span', null, h('span', { class: 'who mute' }, 'new wording'), ' ' + x.text)) : x.kind === 'remove' || x.kind === 'drop' ? h('del', null, s ? s.text : r ? r.text : '') : x.kind === 'points' ? null : x.text;
  const meta = x.scope === 'rubric' && (x.kind === 'add' || x.kind === 'rewrite') ? [x.pts !== '' ? x.pts + ' pts' : '', x.type, x.kind === 'add' && x.expect ? 'Claude’s guess: the model ' + (x.expect === 'no' ? 'fails' : 'passes') + ' it' : ''].filter(Boolean).join(' · ') : '';
  return h('div', { class: 'sug', role: 'group', 'aria-label': 'Suggestion from Claude: ' + what },
    h('div', { class: 'sh' }, h('span', null, SPARK + ' Claude suggests ' + what), x.effect ? h('span', { class: 'who mute' }, x.effect) : null, x.basis ? h('span', { class: 'who mute', title: 'What this suggestion is based on' }, 'from ' + x.basis) : null),
    body ? h('div', { class: 'sb' }, body) : null, meta ? h('div', { class: 'sw' }, meta) : null, x.why ? h('div', { class: 'sw' }, 'Why: ' + x.why) : null,
    h('div', { class: 'row', style: 'margin-top:.35rem' }, h('button', { class: 'btn sm yes', onclick: () => acceptSug(t, x) }, 'Accept'), (x.kind === 'rewrite' || x.kind === 'insert' || x.kind === 'add') ? h('button', { class: 'btn sm ghost', onclick: () => editThenAccept(t, x) }, 'Edit, then accept') : null, h('button', { class: 'btn sm ghost', onclick: () => { x.status = 'dismissed'; x.doneAt = Date.now(); touch(t); render(); } }, 'Dismiss')));
}
const focusBox = t => h('label', { class: 'tfl', style: 'margin-top:.6rem' }, 'Tell Claude what you want from this round (optional, in your words)', h('textarea', { class: 'auto', rows: 2, placeholder: 'For example: keep the CSV rows and make the prompt ask for that file outright. Leave my opening paragraph alone.', oninput: e => { t.focus = e.target.value; touch(t); } }, t.focus || ''));

/* ---------- files that travel with the task: what the model is given, and what the grader is given ---------- */
function filesCard(t, key, title, lead, dropText) {
  const list = t[key] || (t[key] = []), k = 'pics' + key, fk = 'files' + key, B = bucketOf(t, key); const pics = list.filter(o => o.kind === 'pic' || o.frames).length, todo = B.filter(p => { const o = list.find(x => x.name === p.name); return o && !o.picNote; }).length;
  const take = async fs => { BUSY[fk] = 'Opening the files'; render(); try { const r = await readOutputs(t, key === 'refs' ? fs.filter(f => /\.(zip|tar|tgz|gz)$/i.test(f.name) || PIC.has(extOf(f.name)) || VID.has(extOf(f.name))) : fs, key); touch(t); toast(r.added ? r.added + ' file' + (r.added === 1 ? '' : 's') + ' added.' : key === 'refs' ? 'This box takes pictures and videos.' : 'No files were added.'); } catch (e) { toast((e && e.message) || 'Those files could not be opened.'); } BUSY[fk] = false; render(); };
  const pf = pickFile(key === 'refs' ? 'image/*,video/*,.zip' : '', take, true); const drop = h('div', { class: 'drop', style: 'padding:.8rem', ondragover: e => { e.preventDefault(); drop.classList.add('over'); }, ondragleave: () => drop.classList.remove('over'), ondrop: e => { e.preventDefault(); drop.classList.remove('over'); if (e.dataTransfer.files.length) take([...e.dataTransfer.files]); } },
    h('div', { class: 'drops' }, dropText), h('div', { class: 'row c' }, h('label', { class: 'btn sm' }, 'Choose files', pf), BUSY[fk] ? h('span', { class: 'working' }, h('span', { class: 'spin' }), BUSY[fk]) : null));
  const row = o => h('div', { class: 'ofile', style: 'flex-wrap:wrap' }, h('span', { class: 'hit ' + (o.text ? 'yes' : o.kind === 'pic' || o.kind === 'video' ? 'partial' : 'none') }, o.text ? 'read' : o.kind === 'pic' ? 'picture' : o.kind === 'video' ? 'video' : 'name only'), h('span', { style: 'flex:1 1 12rem;min-width:0' }, o.nc ? h('button', { class: 'link', style: 'padding:0;text-align:left', title: 'Show what was read from this file', onclick: () => { let close; close = modal(h('div', null, h('h3', null, o.name), h('pre', { class: 'ifb', style: 'white-space:pre-wrap;overflow-wrap:anywhere;font-size:.86rem;max-height:65vh;overflow:auto;background:rgba(255,255,255,.7);border-radius:12px;padding:.7rem', tabindex: 0 }, o.text), h('div', { class: 'mrow' }, h('button', { class: 'btn', onclick: () => close() }, 'Close'))), { wide: true }); } }, o.name) : o.name, o.note || o.frames ? h('span', { class: 'hint' }, ' \u00b7 ' + [o.note, o.frames ? o.frames + ' still frames taken' : ''].filter(Boolean).join(', ')) : null),
    h('span', { class: 'sz' }, sizeLab(o.size)), h('button', { class: 'icon', style: 'width:1.6rem;height:1.6rem;font-size:1.1rem', 'aria-label': 'Remove ' + o.name, title: 'Remove', onclick: () => { t[key] = list.filter(x => x !== o); RUN[t.id][key === 'outs' ? 'pics' : key] = B.filter(p => p.name !== o.name); touch(t); render(); } }, '\u00d7'),
    key === 'refs' ? h('input', { class: 'inp', type: 'text', style: 'flex:1 1 100%', value: o.cap || '', placeholder: 'In your words: what should the grader take from this, and for which rows?', 'aria-label': 'Your note on ' + o.name, oninput: e => { o.cap = e.target.value; touch(t); } }) : null,
    o.picNote ? h('div', { style: 'flex:1 1 100%;color:var(--im-ink);font-size:.86rem' }, h('span', { class: 'who cl' }, SPARK + ' Claude'), ' ' + o.picNote) : null);
  return h('section', { class: 'card' }, h('h2', null, title, list.length ? h('span', { class: 'stchip st-final' }, list.length + ' file' + (list.length === 1 ? '' : 's')) : null), h('p', { class: 'hint' }, lead), drop,
    list.length ? (key === 'refs' || list.length <= 8 ? list.map(row) : h('details', null, h('summary', { style: 'cursor:pointer;font-weight:700;color:var(--accent-deep);margin-top:.5rem' }, 'Show the ' + list.length + ' files'), list.map(row))) : null,
    pics ? [ERR[k] ? h('div', { class: 'errbox' }, ERR[k]) : null, h('div', { class: 'row' }, BUSY[k] ? [h('span', { class: 'working' }, h('span', { class: 'spin' }), BUSY[k]), CTL[k] ? h('button', { class: 'link', onclick: () => CTL[k].abort() }, 'Stop') : null] : h('button', { class: 'btn sm clb', disabled: !todo, onclick: () => askPics(key) }, SPARK + ' Describe the pictures' + (list.some(o => o.frames) ? ' and video frames' : '') + ' with Claude'), h('span', { class: 'hint in' }, todo ? 'Claude writes down what each one shows, so its later suggestions can use it. Its words appear in lilac under the file.' : B.length ? 'All described.' : 'Pictures and videos are not kept between visits. Add them again to have Claude look.'))] : null);
}

/* ---------- step 1: plug the round in ---------- */
function stepRound(t) {
  const edits = t.log.some(e => e.round === t.round && !e.undone), ls = lastScore(t), G = graded(t);
  const pEdits = t.log.some(e => e.round === t.round && !e.undone && e.scope === 'prompt'), rEdits = t.log.some(e => e.round === t.round && !e.undone && e.scope === 'rubric');
  const pf = pickFile('.txt,.md', async f => { setPrompt(t, (await f.text()).replace(/^﻿/, '')); touch(t); render(); toast('Prompt loaded from ' + f.name + '.'); });
  const rf = pickFile('.csv,.tsv,.xlsx,.xls,.xlsm,.json,.txt,.md', async f => { const rows = await fileRows(f); if (!rows.length) { toast('No rubric rows were found in ' + f.name + '.'); return; } setRows(t, rows, f.name); touch(t); render(); toast(rows.length + ' rows read from ' + f.name + (rows.some(r => r.hit) ? ', with results.' : '.')); });
  const gf = pickFile('.json,.csv,.tsv,.xlsx,.xls,.txt', async f => { let list = extOf(f.name) === 'json' ? resultsFromAny(await f.text()) : (await fileRows(f)).map((r, i) => ({ n: i + 1, got: r.got, hit: r.hit, text: r.text })).filter(x => x.hit); if (!list.length) list = resultsFromAny(await f.text()); if (!list.length) { toast('No results were found in ' + f.name + '. Paste a few lines of it into the box instead, or send them to Claude to match the format.'); return; } const r = applyResults(t, list); touch(t); render(); toast(r.set + ' of ' + graded(t).length + ' results read from ' + f.name + '.' + (r.odd ? ' ' + r.odd + ' did not match their row text, so check them.' : '')); });
  const sr = pickFile('image/*', fs => readShots('R', fs), true), sq = pickFile('image/*', fs => readShots('Q', fs), true);
  const rpaste = h('textarea', { class: 'short', placeholder: 'Paste rubric rows: CSV with a header, cells copied from a sheet, JSON, or one row per line' });
  const gpaste = h('textarea', { class: 'short', placeholder: 'Select the Grading Results table on the report page, copy it, and paste it here.\n#1  2  2  Yes  The delivered package includes a QGIS project file…' });
  const qpaste = h('textarea', { class: 'short', placeholder: 'Copy the Task quality report and paste it here.\nGrader - Major\nThe mockup asks for wind in one layer…\nSuggested edit: Drop those three tests…' });
  const rep = t.score === '' ? null : +t.score, diff = rep != null && ls.s != null ? Math.abs(rep - ls.s) : 0;
  return [
    h('section', { class: 'card' }, h('h2', null, 'This round'),
      h('div', { class: 'grid2' }, h('label', { class: 'tfl' }, 'Task name', h('input', { class: 'inp', type: 'text', value: t.title, placeholder: 'For example: P2 - Hurricane Lala', oninput: e => { t.title = e.target.value; touch(t); } })), h('label', { class: 'tfl' }, 'Label for this graded round', h('input', { class: 'inp', type: 'text', value: t.roundLabel || '', placeholder: 'For example: Revision 2, 11/23', oninput: e => { t.roundLabel = e.target.value; touch(t); } }))),
      h('div', { class: 'row' }, h('label', { class: 'tfl' }, 'Normalized score on the report', h('input', { class: 'inp narrow', type: 'number', step: '0.01', min: 0, max: 1, value: t.score, placeholder: '0.58', onchange: e => { t.score = num(e.target.value); touch(t); render(); } })), h('label', { class: 'tfl' }, 'Your target: under', h('input', { class: 'inp narrow', type: 'number', step: '0.01', min: 0, max: 1, value: t.target, onchange: e => { t.target = num(e.target.value) || 0.2; touch(t); render(); } })),
        ls.n ? h('span', { class: 'hint in' }, 'From the row results: ' + ls.got + ' of ' + ls.pos + ' points = ' + f2(ls.s) + (rep == null ? '.' : diff < 0.006 ? ', which matches the report.' : '. The report says ' + f2(rep) + '. A small gap is normal: the platform can weigh partial credit and negative rows differently from the per-row numbers it shows.')) : null)),
    h('div', { class: 'grid2' },
      h('section', { class: 'card' }, h('h2', null, 'The prompt that was graded', t.segs.length ? h('span', { class: 'stchip st-final' }, t.segs.filter(s => s.o != null).length + ' sentences') : null),
        t.promptFrom === 'screenshot' ? h('div', { class: 'manual' }, 'This text was typed out from your screenshot, so a character may differ from your original. Paste your own copy over it to be sure every sentence is exactly yours. ', h('button', { class: 'link', onclick: () => { t.promptFrom = ''; touch(t); render(); } }, 'It matches, keep it')) : null,
        pEdits ? h('p', { class: 'hint' }, 'You have changed the prompt this round, so the starting text is locked. Carry on in the Prompt step, or undo those changes to replace it.')
          : [h('p', { class: 'hint' }, 'Paste it exactly as you wrote it. The page stores each sentence character for character and never rewrites one.'), h('textarea', { class: 'big', placeholder: 'Paste your prompt here', onchange: e => { setPrompt(t, e.target.value); touch(t); render(); } }, t.base.prompt), h('div', { class: 'row' }, h('label', { class: 'btn sm ghost' }, 'Load from a file', pf))]),
      h('section', { class: 'card' }, h('h2', null, 'The rubric that was graded', G.length ? h('span', { class: 'stchip st-final' }, G.length + ' rows') : null),
        rEdits ? h('p', { class: 'hint' }, 'You have changed the rubric this round, so the starting rows are locked. Carry on in the Rubric step, or undo those changes to replace them.')
          : [h('p', { class: 'hint' }, 'Load the rubric file you gave the platform (CSV with criterion, score, tags, forms works as is), or paste rows.' + (t.rubricFrom ? ' Loaded from ' + t.rubricFrom + '.' : '')), rpaste, h('div', { class: 'row' }, h('button', { class: 'btn sm', onclick: () => { const rows = rowsFromText(rpaste.value); if (!rows.length) { toast('No rows were found in what you pasted.'); return; } setRows(t, rows, 'pasted text'); touch(t); render(); toast(rows.length + ' rows read.'); } }, G.length ? 'Replace with pasted rows' : 'Use pasted rows'), h('label', { class: 'btn sm ghost' }, 'Load from a file', rf))])),
    h('div', { class: 'grid2' },
      filesCard(t, 'ins', 'Input files the model is given', 'Everything that goes to the model with the prompt, of any type. Claude uses this to judge whether a row can be done from the inputs, and what to add to the bundle so a harder check stays fair.', 'Drop the input files here, or a .zip or .tar.gz of them. Text, code, tables and project files are read. Pictures and video frames can be shown to Claude. NetCDF-4 and HDF5 grids (.nc, .nc4) are opened: header text, coordinates, time range and each variable with its units and value range. Anything else is listed by name and size.'),
      filesCard(t, 'refs', 'Reference media for the grader', 'Pictures and videos that go with the rubric, so the grader can see what a good output looks like. Add your own note to each. Claude can describe them and point rows at them.', 'Drop pictures and videos here. A video is sampled as 4 still frames, because Claude cannot watch video.')),
    h('div', { class: 'grid2' },
      h('section', { class: 'card' }, h('h2', null, 'Grading results, row by row', ls.n ? h('span', { class: 'stchip ' + (ls.n === G.length ? 'st-final' : 'st-rev') }, ls.n + ' of ' + G.length + ' rows') : null),
        h('p', { class: 'hint' }, 'From the Task grading tab of the report: which rows the model hit and what each earned. Load the results file the report page downloads (.json, or .csv), paste its contents or the table, or have Claude read a screenshot. You can fix any row by hand in the next step.'),
        gpaste, ERR.shotR ? h('div', { class: 'errbox' }, ERR.shotR) : null,
        h('div', { class: 'row' }, h('button', { class: 'btn sm', disabled: !G.length, onclick: () => { const list = resultsFromAny(gpaste.value); if (!list.length) { toast('No results were found. Paste the JSON from the results file, or rows that read like: #12 3 0 No, then the criterion.'); return; } const r = applyResults(t, list); touch(t); render(); toast(r.set + ' results read.' + (r.odd ? ' ' + r.odd + ' did not match their row text, so check them.' : '')); } }, 'Use pasted results'), h('label', { class: 'btn sm ghost' }, 'Load the results file (.json)', gf),
          BUSY.shotR ? h('span', { class: 'working' }, h('span', { class: 'spin' }), BUSY.shotR) : h('label', { class: 'btn sm clb' }, SPARK + ' Read a screenshot', sr)), G.length ? null : h('p', { class: 'hint' }, 'Add the rubric first, so results have rows to land on.')),
      h('section', { class: 'card' }, h('h2', null, 'Task quality notes', t.quality.length ? h('span', { class: 'stchip st-final' }, t.quality.length + ' notes') : null),
        h('p', { class: 'hint' }, 'From the Task quality tab: what the reviewer says is unclear in the task or unfair in the grading. These decide which lost points will survive review.'),
        qpaste, ERR.shotQ ? h('div', { class: 'errbox' }, ERR.shotQ) : null,
        h('div', { class: 'row' }, h('button', { class: 'btn sm', onclick: () => { const list = qualityFromText(qpaste.value); if (!list.length) { toast('No notes were found. Each note starts with a line like "Grader - Major".'); return; } t.quality.push(...list.map(mkQ)); touch(t); render(); toast(list.length + ' notes read.'); } }, 'Use pasted notes'),
          BUSY.shotQ ? h('span', { class: 'working' }, h('span', { class: 'spin' }), BUSY.shotQ) : h('label', { class: 'btn sm clb' }, SPARK + ' Read a screenshot', sq), t.quality.length ? h('button', { class: 'link', onclick: () => { t.quality = []; touch(t); render(); } }, 'Clear the notes') : null))),
    h('div', { class: 'row' }, h('span', { class: 'hint in' }, edits ? 'This round already has changes in its log.' : ''), h('button', { class: 'btn', onclick: () => go('read') }, 'Next: read the score'))
  ];
}

/* ---------- the bubble behind a quality note's "rows" chip: read the rows, jump to one, or edit one in place ---------- */
let POP = null;
function closePop() { if (!POP) return; clearTimeout(POP.tm); POP.el.remove(); document.removeEventListener('keydown', POP.key); document.removeEventListener('pointerdown', POP.out, true); POP = null; }
function popLeave() { if (!POP || POP.pin) return; const P0 = POP; clearTimeout(P0.tm); P0.tm = setTimeout(() => { if (POP === P0 && !P0.pin && !P0.el.contains(document.activeElement)) closePop(); }, 350); }
function jumpRow(t, r, step) {
  closePop(); IT.step = step; IT.filt = 'all'; render();
  requestAnimationFrame(() => { const tr = document.querySelector('#tab-iterate tr[data-row="' + r.id + '"]'); if (!tr) return; tr.scrollIntoView({ block: 'center' }); tr.classList.add('flash'); setTimeout(() => tr.classList.remove('flash'), 2400); const ta = step === 'rubric' && tr.querySelector('textarea'); if (ta) ta.focus({ preventScroll: true }); });
}
function rowsPop(anchor, t, q, i, pin) {
  if (POP && POP.q === q) { clearTimeout(POP.tm); if (pin && !POP.pin) { POP.pin = true; const f = POP.el.querySelector('button,input'); if (f) f.focus(); } return; } closePop();
  const el = h('div', { id: 'itPop', role: 'dialog', 'aria-label': 'Rows linked to quality note Q' + (i + 1) }); let editing = null;
  const fill = () => {
    const rows = q.rows.map(id => t.rows.find(r => r.id === id)).filter(Boolean); const nums = rows.map(r => graded(t).indexOf(r) + 1).filter(Boolean);
    const one = r => {
      const lab = rowNo(t, r); let main;
      if (editing === r.id) { const ta = h('textarea', { class: 'auto', rows: 2, 'aria-label': 'Edit ' + lab }, r.text); main = h('div', null, ta, h('div', { class: 'row', style: 'margin-top:.3rem' }, h('button', { class: 'btn sm', onclick: () => { const v = ta.value.trim(); if (v && v !== r.text) { rowEdit(t, r, { text: v }, 'me'); touch(t); closePop(); render(); toast(lab + ' edited. It is in the change log as yours.'); } else { editing = null; fill(); } } }, 'Save my edit'), h('button', { class: 'btn sm ghost', onclick: () => { editing = null; fill(); } }, 'Cancel'))); setTimeout(() => ta.focus(), 0); }
      else main = h('div', { class: 'pt' + (r.by !== 'me' ? ' cl' : '') + (r.gone ? ' gone' : '') }, r.text);
      return h('div', { class: 'prow' }, h('div', { class: 'ph' }, h('b', null, lab), h('span', null, r.pts + ' pts'), h('span', { class: 'hit ' + (r.res ? r.res.hit : 'none') }, r.res ? HITLAB[r.res.hit] + ' ' + r.res.got + '/' + r.o.pts : 'No result'), r.gone ? h('span', { class: 'who mute' }, 'dropped this round') : rowState(r) !== 'orig' ? whoChip(r.by) : null), main,
        editing === r.id ? null : h('div', { class: 'row', style: 'margin-top:.15rem' }, r.gone ? null : h('button', { class: 'link', onclick: () => { editing = r.id; POP.pin = true; fill(); } }, 'Edit here'), h('button', { class: 'link', onclick: () => jumpRow(t, r, 'read') }, 'Go to it in the results'), h('button', { class: 'link', onclick: () => jumpRow(t, r, 'rubric') }, 'Go to it in the Rubric step')));
    };
    const inp = h('input', { class: 'inp', type: 'text', style: 'width:100%', value: nums.join(', '), placeholder: 'Row numbers, like 35, 36, 42', 'aria-label': 'Rows this note is about', onfocus: () => { POP.pin = true; }, onkeydown: e => { if (e.key === 'Enter') e.target.blur(); }, onchange: e => { const G = graded(t); const ids = [...new Set((e.target.value.match(/\d+/g) || []).map(n => G[+n - 1]).filter(Boolean).map(r => r.id))]; q.rows = ids; q.rowsBy = 'me'; touch(t); closePop(); render(); toast('Q' + (i + 1) + ' now points at ' + (ids.length ? ids.length + ' row' + (ids.length === 1 ? '' : 's') : 'no rows') + '. The link is yours.'); } });
    el.replaceChildren(h('div', { class: 'row', style: 'margin-top:0' }, h('h3', { style: 'margin:0' }, 'Q' + (i + 1) + ' is about ' + (rows.length ? rows.length + ' row' + (rows.length === 1 ? '' : 's') : 'no rows yet')), q.rowsBy === 'claude' && rows.length ? h('span', { class: 'who cl' }, SPARK + ' linked by Claude') : null, h('span', { class: 'grow' }), h('button', { class: 'icon', 'aria-label': 'Close', title: 'Close', onclick: closePop }, '\u00d7')),
      ...rows.map(one), h('label', { class: 'tfl', style: 'border-top:1px solid rgba(170,100,110,.18);padding-top:.45rem;margin-top:.1rem' }, 'Rows this note is about (change the numbers to relink)', inp));
  };
  POP = { el, q, pin: !!pin, tm: 0, key: e => { if (e.key === 'Escape') { closePop(); if (anchor.isConnected) anchor.focus(); } }, out: e => { if (!el.contains(e.target) && !anchor.contains(e.target)) closePop(); } };
  fill(); document.body.append(el); document.addEventListener('keydown', POP.key); document.addEventListener('pointerdown', POP.out, true);
  el.addEventListener('pointerenter', () => POP && clearTimeout(POP.tm)); el.addEventListener('pointerleave', popLeave);
  const r = anchor.getBoundingClientRect(), w = el.offsetWidth, below = window.innerHeight - r.bottom > Math.min(el.offsetHeight, 300) || r.top < 300;
  el.style.left = Math.max(12, Math.min(r.left, window.innerWidth - w - 12)) + 'px'; if (below) { el.style.top = (r.bottom + 6) + 'px'; el.style.maxHeight = Math.max(160, window.innerHeight - r.bottom - 18) + 'px'; } else { el.style.bottom = (window.innerHeight - r.top + 6) + 'px'; el.style.maxHeight = Math.max(160, r.top - 18) + 'px'; }
  if (pin) { const f = el.querySelector('.link,input'); if (f) f.focus(); }
}
function rowsChip(t, q, i) {
  const G = graded(t), cl = q.rowsBy === 'claude' && q.rows.length, nums = q.rows.map(id => G.findIndex(r => r.id === id) + 1).filter(Boolean);
  return h('button', { type: 'button', class: 'who qrows ' + (cl ? 'cl' : 'mute'), 'aria-haspopup': 'dialog', title: q.rows.length ? 'Point at it to read the rows. Click to keep the bubble open.' : 'Link this note to rubric rows', onclick: e => rowsPop(e.currentTarget, t, q, i, true), onpointerenter: e => { if (e.pointerType === 'mouse' && q.rows.length) rowsPop(e.currentTarget, t, q, i, false); }, onpointerleave: popLeave },
    q.rows.length ? (cl ? SPARK + ' ' : '') + 'rows ' + nums.join(', ') : 'link rows');
}

/* ---------- step 2: where the points went ---------- */
function stepRead(t) {
  const G = graded(t); if (!G.length) return h('section', { class: 'card' }, h('h2', null, 'No rubric yet'), h('p', null, 'Add the rubric and the grading results on the first step.'));
  const ls = lastScore(t), fair = lastScore(t, r => r.tri === 'contested'); const lost = G.filter(r => r.res && (+r.res.got || 0) < (+r.o.pts || 0) && +r.o.pts > 0);
  const lostPts = lost.reduce((a, r) => a + (+r.o.pts - (+r.res.got || 0)), 0), con = lost.filter(r => r.tri === 'contested'), conPts = con.reduce((a, r) => a + (+r.o.pts - (+r.res.got || 0)), 0), weak = lost.filter(r => r.tri === 'weak');
  const qOf = r => t.quality.map((q, i) => q.rows.includes(r.id) ? i + 1 : 0).filter(Boolean);
  const F = { all: () => true, lost: r => lost.includes(r), contested: r => r.tri === 'contested', weak: r => r.tri === 'weak', passed: r => r.res && !lost.includes(r), none: r => !r.res }; const show = G.filter(F[IT.filt] || F.all);
  const body = h('tbody'); show.forEach(r => {
    const n = G.indexOf(r) + 1, qs = qOf(r);
    body.append(h('tr', { 'data-row': r.id }, h('td', { class: 'num' }, n), h('td', null, h('span', { class: 'rt' }, r.o.text), r.text !== r.o.text && !r.gone ? h('div', { class: 'smeta', style: 'margin:.15rem 0' }, whoChip(r.by), h('span', null, 'now: ', h('i', null, r.text))) : null, r.triWhy && r.triBy === 'claude' ? h('div', { class: 'hint', style: 'margin:.15rem 0 0' }, h('span', { class: 'who cl' }, SPARK + ' Claude'), ' ' + r.triWhy) : null, qs.length ? h('div', { class: 'hint', style: 'margin:.15rem 0 0' }, 'Quality note' + (qs.length > 1 ? 's ' : ' ') + qs.map(q => 'Q' + q).join(', ')) : null),
      h('td', { class: 'c' }, r.o.pts), h('td', { class: 'c' }, r.res ? r.res.got : '–'),
      h('td', null, h('select', { 'aria-label': 'Result for row ' + n, onchange: e => { const v = e.target.value; r.res = v ? { hit: v, got: gotFor({ pts: r.o.pts }, v) } : null; touch(t); render(); } }, ['', 'yes', 'partial', 'no'].map(v => h('option', { value: v, selected: (r.res ? r.res.hit : '') === v }, HITLAB[v])))),
      h('td', null, h('select', { class: r.triBy === 'claude' && r.tri ? 'byc' : '', 'aria-label': 'How you read row ' + n, title: r.triBy === 'claude' && r.tri ? 'Set by Claude. Pick a value to make it yours.' : '', onchange: e => { r.tri = e.target.value; r.triBy = 'me'; r.triWhy = ''; touch(t); render(); } }, [['', 'Not sorted'], ['weak', 'Model weakness'], ['contested', 'Contested'], ['easy', 'Easy pass']].map(([v, l]) => h('option', { value: v, selected: r.tri === v }, (r.triBy === 'claude' && r.tri === v && v ? SPARK + ' ' : '') + l))))));
  });
  const pill = (k, l, n) => h('button', { class: 'pill' + (IT.filt === k ? ' on' : ''), 'aria-pressed': IT.filt === k, onclick: () => { IT.filt = k; render(); } }, l + ' ' + n);
  return [
    h('section', { class: 'card' }, h('h2', null, 'Where the score stands'),
      h('div', { class: 'ttiles' }, tile(f2(t.score !== '' ? +t.score : ls.s), 'normalized score, last round', 'warn'), tile('under ' + f2(+t.target), 'your target', 'good'), tile(ls.got + ' of ' + ls.pos, 'points the model earned'), tile(lost.length + ' rows, ' + lostPts + ' pts', 'lost by the model'), tile(conPts + ' pts', 'of those lost points are contested', conPts ? 'warn' : ''), tile(f2(fair.s), 'score if contested rows are struck', fair.s != null && fair.s > (ls.s || 0) + 0.005 ? 'warn' : '')),
      h('p', { class: 'hint' }, 'A lost row only counts toward a low score if it survives review. "Contested" rows are the ones the quality notes call unsupported by the task. Left as they are, they are likely to be struck, and the score goes up. Each one needs a sentence in the prompt that asks for it, or it should go. "Model weakness" rows are fair misses: keep those and build around them.'),
      claudeBar('triage', t.rows.some(r => r.triBy === 'claude') ? 'Sort again with Claude' : 'Sort the rows with Claude', askTriage, 'Claude reads the results next to the quality notes and labels each lost row. Its labels are dashed lilac until you change them.')),
    h('section', { class: 'card' }, h('div', { class: 'row', style: 'margin-top:0' }, h('h2', { style: 'margin:0' }, 'Row by row'), h('span', { class: 'grow' }), pill('all', 'All', G.length), pill('lost', 'Lost', lost.length), pill('contested', 'Contested', G.filter(F.contested).length), pill('weak', 'Model weakness', weak.length), pill('passed', 'Passed', G.filter(F.passed).length), G.some(F.none) ? pill('none', 'No result', G.filter(F.none).length) : null),
      h('div', { class: 'ttw' }, h('table', null, h('thead', null, h('tr', null, h('th', null, '#'), h('th', null, 'Row as graded'), h('th', null, 'Pts'), h('th', null, 'Got'), h('th', null, 'Hit'), h('th', null, 'Your read'))), body), show.length ? null : h('p', { class: 'empty', style: 'padding:0 1rem' }, 'No rows in this view.'))),
    h('section', { class: 'card' }, h('h2', null, 'Quality notes', h('span', { class: 'count' }, t.quality.length)), t.quality.length ? h('p', { class: 'hint' }, 'Point at a note\u2019s rows chip to read those rows, jump to one, or edit one in the bubble. Say where you stand on each note. Claude uses your stance: "Fix it" means follow the reviewer, "Keep my approach" means find a way to make your check fair by anchoring it in the prompt.') : h('p', { class: 'empty' }, 'No quality notes yet. Add them on the first step.'),
      t.quality.map((q, i) => h('div', { class: 'qn ' + q.sev }, h('div', { class: 'row', style: 'margin-top:0' }, h('b', null, 'Q' + (i + 1) + ' · ' + q.target + ' · ' + q.sev), rowsChip(t, q, i), h('span', { class: 'grow' }),
        h('button', { class: 'btn sm yes' + (q.stance === 'fix' ? ' on' : ''), 'aria-pressed': q.stance === 'fix', onclick: () => { q.stance = q.stance === 'fix' ? '' : 'fix'; touch(t); render(); } }, 'Fix it'), h('button', { class: 'btn sm no' + (q.stance === 'keep' ? ' on' : ''), 'aria-pressed': q.stance === 'keep', onclick: () => { q.stance = q.stance === 'keep' ? '' : 'keep'; touch(t); render(); } }, 'Keep my approach')),
        h('div', null, q.issue), q.edit ? h('div', { class: 'qe' }, 'Reviewer suggests: ' + q.edit) : null))),
    h('div', { class: 'row' }, h('span', { class: 'grow' }), h('button', { class: 'btn', onclick: () => go('outs') }, 'Next: the model’s outputs'))
  ];
}

/* ---------- step 3: the model's output files ---------- */
function stepOuts(t) {
  const rows = act(t), R = { pics: bucketOf(t, 'outs') }; const take = async fs => { BUSY.files = 'Opening the files'; render(); try { const r = await readOutputs(t, fs); touch(t); toast(r.added + ' file' + (r.added === 1 ? '' : 's') + ' added' + (r.skipped ? ', ' + r.skipped + ' skipped (dependency folders)' : '') + '.'); } catch (e) { toast((e && e.message) || 'Those files could not be opened.'); } BUSY.files = false; render(); };
  const pf = pickFile('', take, true); const drop = h('div', { class: 'drop', ondragover: e => { e.preventDefault(); drop.classList.add('over'); }, ondragleave: () => drop.classList.remove('over'), ondrop: e => { e.preventDefault(); drop.classList.remove('over'); if (e.dataTransfer.files.length) take([...e.dataTransfer.files]); } },
    h('div', { class: 'dropt' }, 'Drop the model’s output here'), h('div', { class: 'drops' }, 'The output_files.tar.gz from the report works as is. So do .zip files and loose files. Text, code, CSV, markdown, QGIS projects and database table names are read. Pictures go to Claude as pictures, and each video as 4 still frames. 3D files are listed by name and size.'), h('div', { class: 'row c' }, h('label', { class: 'btn sm' }, 'Choose files', pf), BUSY.files ? h('span', { class: 'working' }, h('span', { class: 'spin' }), BUSY.files) : null));
  const read = t.outs.filter(o => o.text).length, pics = t.outs.filter(o => o.kind === 'pic').length; const judged = rows.filter(r => r.cg);
  const differ = judged.filter(r => r.res && r.cg.v && r.cg.v !== r.res.hit), show = IT.filt === 'differ' ? differ : judged; const body = h('tbody');
  show.forEach(r => body.append(h('tr', null, h('td', { class: 'num' }, rowNo(t, r).replace('Row ', '')), h('td', null, r.text), h('td', null, h('span', { class: 'hit ' + (r.res ? r.res.hit : 'none') }, r.res ? HITLAB[r.res.hit] : 'No result')), h('td', null, h('span', { class: 'who cl' }, SPARK + ' ' + (r.cg.v ? HITLAB[r.cg.v] : 'Cannot tell'))), h('td', null, h('span', { style: 'color:var(--im-ink);font-size:.9rem' }, r.cg.ev)))));
  const P = (t.assess && t.assess.pointers) || [], KL = { weakness: 'Weakness seen', strength: 'Strength seen', grader: 'Grading to tighten' };
  return [
    h('section', { class: 'card' }, h('h2', null, 'Plug in what the model produced', t.outs.length ? h('span', { class: 'stchip st-final' }, t.outs.length + ' files') : null), drop,
      t.outs.length ? [h('p', { class: 'hint' }, read + ' read as text, ' + pics + ' picture' + (pics === 1 ? '' : 's') + (t.outs.some(o => o.frames) ? ', ' + t.outs.filter(o => o.kind === 'video').length + ' video (still frames taken for Claude)' : '') + (pics && R.pics.filter(p => p.at == null).length < pics ? ' (add them again to let Claude see them, pictures are not kept between visits)' : '') + ', ' + t.outs.filter(o => !o.text && o.kind === 'bin').length + ' listed by name only.'),
        h('details', null, h('summary', { style: 'cursor:pointer;font-weight:700;color:var(--accent-deep)' }, 'Show the file list'), t.outs.map(o => h('div', { class: 'ofile' }, h('span', { class: 'hit ' + (o.text ? 'yes' : o.kind === 'pic' || o.kind === 'video' ? 'partial' : 'none') }, o.text ? 'read' : o.kind === 'pic' ? 'picture' : o.kind === 'video' ? 'video' : 'name only'), h('span', null, o.name, o.note ? h('span', { class: 'hint' }, ' · ' + o.note) : null, o.picNote ? h('div', { style: 'color:var(--im-ink);font-size:.86rem' }, SPARK + ' ' + o.picNote) : null), h('span', { class: 'sz' }, sizeLab(o.size))))),
        h('div', { class: 'row' }, h('button', { class: 'link', onclick: () => { t.outs = []; bucketOf(t, 'outs').length = 0; touch(t); render(); } }, 'Remove all files'))] : null,
      h('label', { class: 'tfl', style: 'margin-top:.7rem' }, 'Your own notes on the outputs (yours, never rewritten, and Claude reads them)', h('textarea', { class: 'auto', rows: 2, placeholder: 'What you saw when you opened the site, the ParaView state, the report…', oninput: e => { t.outNotes = e.target.value; touch(t); } }, t.outNotes || ''))),
    h('section', { class: 'card' }, h('h2', null, 'Claude’s read of the outputs against your rubric', t.assess ? h('span', { class: 'who cl' }, SPARK + ' ' + judged.length + ' rows read') : null),
      h('p', { class: 'hint' }, 'A second, strict grade from the files themselves, kept beside the platform’s grade. Where the two differ, the row wording probably leaves room, and tightening it is a fair way to lose the model points. Claude sees a video only as 4 still frames and cannot open 3D binaries, so it says "cannot tell" for rows that need more than that.'),
      claudeBar('assess', t.assess ? 'Assess again' : 'Assess the outputs with Claude', assess, t.outs.length ? rows.length + ' rows, sent in groups. This takes a few minutes.' : 'Add the output files first.'),
      P.length ? [h('h3', { style: 'margin-top:.8rem' }, 'Pointers for the next round'), P.map(p => h('div', { class: 'clbox' }, h('div', { class: 'ch' }, h('span', null, SPARK + ' ' + KL[p.kind]), h('span', { class: 'grow' }), h('button', { class: 'icon', 'aria-label': 'Dismiss this pointer', title: 'Dismiss', onclick: () => { t.assess.pointers = t.assess.pointers.filter(x => x !== p); touch(t); render(); } }, '×')), h('div', { style: 'color:var(--ink)' }, p.text), p.ev ? h('div', { style: 'font-size:.88rem' }, 'Seen in: ' + p.ev) : null, p.next ? h('div', { style: 'font-size:.9rem;font-weight:700' }, 'Next: ' + p.next) : null))] : null,
      judged.length ? [h('div', { class: 'row' }, h('h3', { style: 'margin:0' }, 'Row by row'), h('span', { class: 'grow' }), h('button', { class: 'pill' + (IT.filt !== 'differ' ? ' on' : ''), onclick: () => { IT.filt = 'all'; render(); } }, 'All ' + judged.length), h('button', { class: 'pill' + (IT.filt === 'differ' ? ' on' : ''), onclick: () => { IT.filt = 'differ'; render(); } }, 'Grader and Claude differ ' + differ.length)),
        h('div', { class: 'ttw' }, h('table', null, h('thead', null, h('tr', null, h('th', null, '#'), h('th', null, 'Row'), h('th', null, 'Grader'), h('th', null, 'Claude'), h('th', null, 'Claude’s evidence'))), body))] : null,
      openSugs(t, 'rubric').some(x => x.basis === 'Output files') ? h('div', { class: 'tip' }, 'Claude also proposed new rows from what it saw. They are waiting on the Rubric step.') : null),
    h('div', { class: 'row' }, h('span', { class: 'grow' }), h('button', { class: 'btn', onclick: () => go(EXT.steps.some(x => x.key === 'holes') ? 'holes' : 'prompt') }, EXT.steps.some(x => x.key === 'holes') ? 'Next: the data map and holes' : 'Next: the prompt'))
  ];
}

/* ---------- step 4: the prompt, sentence by sentence ---------- */
const EDIT = { id: null, add: null };
function stepPrompt(t) {
  if (!t.segs.length) return h('section', { class: 'card' }, h('h2', null, 'No prompt yet'), h('p', null, 'Add the prompt on the first step.'));
  const open = openSugs(t, 'prompt'), L = live(t); const c = { orig: 0, mine: 0, cl: 0, gone: 0 };
  for (const s of t.segs) { const st = segState(s); if (st === 'gone') { if (s.o != null) c.gone++; } else if (st === 'orig') c.orig++; else if (s.by === 'me') c.mine++; else c.cl++; }
  const same = joinPrompt(t) === t.base.prompt; const list = []; let n = 0, prevPara = true;
  for (const x of open.filter(x => x.kind === 'insert' && !x.target)) list.push(sugCard(t, x));
  t.segs.forEach((s, i) => {
    const st = segState(s); if (!s.gone) n++; const cl = !s.gone && s.by !== 'me';
    const acts = s.gone ? [h('button', { class: 'link', onclick: () => { segGone(t, s, false, 'me'); touch(t); render(); } }, 'Put back')]
      : [h('button', { class: 'link', onclick: () => { EDIT.id = s.id; EDIT.add = null; render(); } }, 'Edit'), h('button', { class: 'link', onclick: () => { EDIT.add = s.id; EDIT.id = null; render(); } }, 'Add after'), h('button', { class: 'link', onclick: () => { segGone(t, s, true, 'me'); touch(t); render(); } }, 'Remove'), st === 'edited' ? h('button', { class: 'link', title: 'Back to the wording this round started with', onclick: () => { segEdit(t, s, s.o, 'me'); touch(t); render(); } }, 'Revert') : null];
    let main;
    if (EDIT.id === s.id) { const ta = h('textarea', { class: 'auto', rows: 2, 'aria-label': 'Edit sentence ' + n }, s.text); main = h('div', null, ta, h('div', { class: 'row', style: 'margin-top:.3rem' }, h('button', { class: 'btn sm', onclick: () => { const v = ta.value; EDIT.id = null; if (v.trim() && v !== s.text) { segEdit(t, s, v, 'me'); touch(t); } render(); } }, 'Save my edit'), h('button', { class: 'btn sm ghost', onclick: () => { EDIT.id = null; render(); } }, 'Cancel'))); setTimeout(() => ta.focus(), 0); }
    else main = h('div', { class: 'stx' + (cl ? ' cl' : '') }, st === 'edited' && s.by === 'me' ? D(s.o, s.text) : s.text);
    list.push(h('div', { class: 'sg' + (cl ? ' cl' : '') + (s.gone ? ' gone' : '') + (prevPara && i ? ' para' : '') }, h('span', { class: 'sn' }, s.gone ? '–' : n), main, h('div', { class: 'sacts' }, acts),
      st === 'orig' ? null : h('div', { class: 'smeta' }, st === 'gone' ? h('span', { class: 'who mute' }, 'removed this round') : st === 'added' ? [whoChip(s.by), 'new this round'] : [whoChip(s.by), s.by === 'me' ? 'edited this round' : h('span', null, 'was: ', h('i', null, s.o))])));
    if (EDIT.add === s.id) { const ta = h('textarea', { class: 'auto', rows: 2, placeholder: 'Your new sentence', 'aria-label': 'New sentence after sentence ' + n }); const para = h('input', { type: 'checkbox' }); list.push(h('div', { class: 'sg', style: 'margin-left:2.6rem' }, h('span', { class: 'sn' }, '+'), h('div', null, ta, h('div', { class: 'row', style: 'margin-top:.3rem' }, h('button', { class: 'btn sm', onclick: () => { const v = ta.value.trim(); EDIT.add = null; if (v) { segAdd(t, t.segs.indexOf(s), v, 'me', para.checked); touch(t); } render(); } }, 'Add my sentence'), h('label', { class: 'chk' }, para, 'as its own paragraph'), h('button', { class: 'btn sm ghost', onclick: () => { EDIT.add = null; render(); } }, 'Cancel'))), h('span', null))); setTimeout(() => ta.focus(), 0); }
    for (const x of open.filter(x => x.target === s.id)) list.push(sugCard(t, x));
    prevPara = /\n\s*\n/.test(s.sep);
  });
  return [
    h('section', { class: 'card' }, h('h2', null, 'Your prompt for the next round'), legend(),
      h('div', { class: 'ttiles' }, tile(c.orig, 'sentences exactly as the round started', 'good'), tile(c.mine, 'edited or added by you'), tile(c.cl, 'changed through a Claude suggestion you accepted', c.cl ? 'cl' : ''), tile(c.gone, 'removed'), tile(open.length, 'Claude suggestions waiting')),
      h('div', { class: 'tip' }, same ? 'Checked: the prompt is identical, character for character, to the text this round started with.' : 'The prompt differs from the text this round started with in ' + (c.mine + c.cl + c.gone) + ' place' + (c.mine + c.cl + c.gone === 1 ? '' : 's') + '. Each one is in the change log on the last step, with who made it, and can be undone there.'),
      focusBox(t), claudeBar('prompt', open.length ? 'Ask Claude for more suggestions' : 'Ask Claude for suggestions', askPrompt, 'Claude reads the prompt, the results, the quality notes and your stance on each. Its suggestions appear under the sentence they belong to.'),
      open.length > 1 ? h('div', { class: 'row' }, h('button', { class: 'link', onclick: () => { open.forEach(x => { x.status = 'dismissed'; }); touch(t); render(); } }, 'Dismiss all ' + open.length + ' suggestions')) : null),
    h('section', { class: 'card' }, h('div', { class: 'row', style: 'margin-top:0' }, h('h2', { style: 'margin:0' }, 'Sentence by sentence'), h('span', { class: 'grow' }), h('button', { class: 'btn sm ghost', onclick: () => copy(joinPrompt(t), 'Prompt copied.') }, 'Copy the prompt')), list),
    h('div', { class: 'row' }, h('span', { class: 'grow' }), h('button', { class: 'btn', onclick: () => go('rubric') }, 'Next: the rubric'))
  ];
}

/* ---------- step 5: the rubric ---------- */
function stepRubric(t) {
  if (!t.rows.length) return h('section', { class: 'card' }, h('h2', null, 'No rubric yet'), h('p', null, 'Add the rubric on the first step.'));
  const open = openSugs(t, 'rubric'), p = proj(t), need = p.pass > 0 ? Math.ceil(p.pass / (+t.target || 0.2)) : 0; const has = r => open.some(x => x.target === r.id);
  const F = { all: () => true, sug: has, changed: r => rowState(r) !== 'orig', lost: r => r.res && r.res.hit !== 'yes' && !r.gone, new: r => !r.o }; const show = t.rows.filter(F[IT.filt] || F.all); const body = h('tbody');
  show.forEach(r => {
    const st = rowState(r), lab = rowNo(t, r), cl = r.by !== 'me';
    body.append(h('tr', { 'data-row': r.id, class: (r.gone ? 'gone ' : '') + (!r.o ? 'new' : '') }, h('td', { class: 'num' }, lab.replace('Row ', '').replace('New row ', '+')),
      h('td', null, r.gone ? h('span', { class: 'rt' }, r.text) : h('textarea', { rows: 1, class: cl ? 'stx cl' : '', 'aria-label': lab + ' text', onchange: e => { const v = e.target.value.trim(); if (!v) { e.target.value = r.text; return; } rowEdit(t, r, { text: v }, 'me'); touch(t); render(); } }, r.text),
        st === 'orig' ? null : h('div', { class: 'smeta', style: 'margin:.15rem 0' }, st === 'gone' ? h('span', { class: 'who mute' }, 'dropped this round') : [whoChip(r.by), st === 'added' ? 'new this round' : r.o.text !== r.text ? h('span', null, 'was: ', h('i', null, r.o.text)) : 'points or type changed']),
        open.filter(x => x.target === r.id).map(x => sugCard(t, x))),
      h('td', null, h('input', { class: 'inp', type: 'number', step: 'any', disabled: r.gone, value: r.pts, 'aria-label': 'Points for ' + lab, onchange: e => { rowEdit(t, r, { pts: num(e.target.value) }, 'me'); touch(t); render(); } })),
      h('td', null, h('select', { disabled: r.gone, 'aria-label': 'Type of ' + lab, onchange: e => { rowEdit(t, r, { type: e.target.value }, 'me'); touch(t); render(); } }, [...new Set(['', ...TYPES, r.type])].map(v => h('option', { value: v, selected: r.type === v }, v || 'No type')))),
      h('td', null, h('span', { class: 'hit ' + (r.res ? r.res.hit : 'none') }, r.res ? HITLAB[r.res.hit] + ' ' + r.res.got + '/' + r.o.pts : '–')),
      h('td', null, r.gone ? null : h('select', { class: r.expBy === 'claude' && r.exp ? 'byc' : '', 'aria-label': 'What you expect next round for ' + lab, title: r.expBy === 'claude' && r.exp ? 'Claude’s guess. Pick a value to make it yours.' : '', onchange: e => { r.exp = e.target.value; r.expBy = 'me'; touch(t); render(); } }, [['', r.res ? 'Same as last' : 'Unknown'], ['yes', 'Model passes'], ['partial', 'Partly'], ['no', 'Model fails']].map(([v, l]) => h('option', { value: v, selected: r.exp === v }, (r.expBy === 'claude' && r.exp === v && v ? SPARK + ' ' : '') + l)))),
      h('td', null, r.gone ? h('button', { class: 'link', onclick: () => { rowGone(t, r, false, 'me'); touch(t); render(); } }, 'Put back') : h('button', { class: 'link', onclick: () => { rowGone(t, r, true, 'me'); touch(t); render(); } }, 'Drop'))));
  });
  const pill = (k, l, n) => h('button', { class: 'pill' + (IT.filt === k ? ' on' : ''), 'aria-pressed': IT.filt === k, onclick: () => { IT.filt = k; render(); } }, l + ' ' + n); const adds = open.filter(x => x.kind === 'add');
  return [
    h('section', { class: 'card' }, h('h2', null, 'Your rubric for the next round'), legend(),
      h('div', { class: 'ttiles' }, tile(projText(p), 'projected score next round', p.hi != null && p.hi < +t.target ? 'good' : 'warn'), tile('under ' + f2(+t.target), 'target', 'good'), tile(p.pass + ' of ' + p.pos, 'points the model is expected to earn'), tile(p.unk, 'rows with no expectation yet'), tile(open.length, 'Claude suggestions waiting')),
      h('p', { class: 'hint' }, 'The projection assumes each unchanged row scores as it did last round. Set "Next round" on a row when you expect otherwise. Rows with no expectation make it a range: the low end has the model fail them all, the high end has it pass them all.' + (need && need > p.pos ? ' At ' + p.pass + ' expected points, the rubric needs about ' + need + ' positive points in total to land under ' + f2(+t.target) + '. It has ' + p.pos + '. So the gap has to close through rows the model fails fairly, or by retiring rows it passes easily.' : '')),
      focusBox(t), claudeBar('rubric', open.length ? 'Ask Claude for more suggestions' : 'Ask Claude for suggestions', askRubric, 'Claude reads your rows next to the current prompt, including sentences you changed this round.')),
    adds.length ? h('section', { class: 'card' }, h('h2', null, 'New rows Claude suggests', h('span', { class: 'who cl' }, SPARK + ' ' + adds.length)), adds.map(x => sugCard(t, x))) : null,
    h('section', { class: 'card' }, h('div', { class: 'row', style: 'margin-top:0' }, h('h2', { style: 'margin:0' }, 'Row by row'), h('span', { class: 'grow' }), pill('all', 'All', t.rows.length), pill('sug', 'With a suggestion', t.rows.filter(has).length), pill('changed', 'Changed', t.rows.filter(F.changed).length), pill('lost', 'Lost last round', t.rows.filter(F.lost).length), pill('new', 'New', t.rows.filter(F.new).length)),
      h('div', { class: 'ttw' }, h('table', null, h('thead', null, h('tr', null, h('th', null, '#'), h('th', null, 'Row'), h('th', null, 'Pts'), h('th', null, 'Type'), h('th', null, 'Last round'), h('th', null, 'Next round'), h('th', null, h('span', { class: 'sr' }, 'Drop')))), body), show.length ? null : h('p', { class: 'empty', style: 'padding:0 1rem' }, 'No rows in this view.')),
      h('div', { class: 'row' }, h('button', { class: 'btn sm ghost', onclick: () => { const r = rowAdd(t, { text: 'New row', pts: 1, type: 'Explicit' }, 'me'); IT.filt = 'new'; touch(t); render(); requestAnimationFrame(() => { const ta = [...document.querySelectorAll('#tab-iterate tr.new textarea')].pop(); if (ta) { ta.focus(); ta.select(); } }); } }, 'Add my own row'))),
    h('div', { class: 'row' }, h('span', { class: 'grow' }), h('button', { class: 'btn', onclick: () => go('next') }, 'Next: changes and the next round'))
  ];
}

/* ---------- step 6: the change log, the plan, and closing the round ---------- */
function compare(t) {
  const segs = t.segs.map(s => { const st = segState(s); const el = st === 'gone' ? (s.o != null ? h('del', null, s.o) : null) : st === 'added' ? h('ins', null, s.text) : st === 'edited' ? D(s.o, s.text) : s.text; return el ? [el, s.sep || ' '] : null; });
  const rows = t.rows.filter(r => rowState(r) !== 'orig').map(r => { const st = rowState(r); return h('div', { class: 'clog', style: 'grid-template-columns:auto minmax(0,1fr)' }, h('span', { class: 'lt' }, rowNo(t, r)), h('div', { class: 'lb' }, st === 'gone' ? h('del', null, r.text) : st === 'added' ? h('ins', null, r.text + ' [' + r.pts + ' pts, ' + r.type + ']') : [D(r.o.text, r.text), (+r.o.pts !== +r.pts || r.o.type !== r.type) ? h('div', { class: 'cmeta' }, h('del', null, r.o.pts + ' pts, ' + r.o.type), ' → ', h('ins', null, r.pts + ' pts, ' + r.type)) : null])); });
  let close; close = modal(h('div', null, h('h3', null, 'This round: start compared with now'), h('h4', null, 'Prompt'), h('div', { class: 'dprompt' }, segs), h('h4', null, 'Rubric rows that changed (' + rows.length + ')'), rows.length ? rows : h('p', { class: 'empty' }, 'No row has changed.'), h('div', { class: 'mrow' }, h('button', { class: 'btn', onclick: () => close() }, 'Close'))), { wide: true });
}
function closeRound(t) {
  const ls = lastScore(t); t.rounds.push({ n: t.round, label: t.roundLabel || '', at: Date.now(), score: t.score !== '' ? +t.score : ls.s, got: ls.got, pos: ls.pos, prompt: t.base.prompt, rows: clone(t.base.rows), changes: t.log.filter(e => e.round === t.round && !e.undone).length });
  t.segs = live(t); t.segs.forEach(s => { s.o = s.text; s.ob = s.by; }); t.rows = act(t); t.rows.forEach(r => { r.o = rowSnap(r); r.res = null; r.exp = ''; r.expBy = ''; r.tri = ''; r.triBy = ''; r.triWhy = ''; r.cg = null; });
  t.base = { prompt: joinPrompt(t), rows: t.rows.map(r => Object.assign(rowSnap(r), { res: null })) }; t.sugs = []; t.quality = []; t.outs = []; t.assess = null; t.brief = null; t.score = ''; t.roundLabel = ''; t.outNotes = ''; t.round++; bucketOf(t, 'outs').length = 0; touch(t); IT.step = 'round'; render(); window.scrollTo(0, 0);
  toast('Round ' + (t.round - 1) + ' closed. Plug in the new grading report when it arrives.');
}
function stepNext(t) {
  const p = proj(t), entries = t.log.filter(e => e.round === t.round), liveN = entries.filter(e => !e.undone).length; const openN = t.sugs.filter(x => x.status === 'open').length;
  const logEl = entries.length ? entries.slice().reverse().map(e => h('div', { class: 'clog' + (e.undone ? ' undone' : '') }, h('div', null, whoChip(e.who), h('div', { class: 'lt' }, new Date(e.at).toLocaleString(undefined, { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' }))),
    h('div', { class: 'lb' }, h('b', null, e.ref + ': ' + ({ edit: 'changed', add: 'added', remove: 'removed', restore: 'put back' })[e.kind] + (e.undone ? ' (undone)' : '')), h('div', null, e.kind === 'edit' ? (closeTo(e.before, e.after) ? D(e.before, e.after) : [h('div', null, h('del', null, e.before)), h('div', null, h('ins', null, e.after))]) : e.kind === 'remove' ? h('del', null, e.before) : h('ins', null, e.after)), e.why ? h('div', { style: 'font-size:.86rem;color:var(--im-ink)' }, SPARK + ' Claude’s reason: ' + e.why) : null),
    canUndo(t, e) ? h('button', { class: 'link', onclick: () => undo(t, e) }, 'Undo') : h('span', null))) : h('p', { class: 'empty' }, 'No changes yet this round. Your prompt and rubric are exactly as the round started.');
  const hist = t.rounds.length ? h('div', { class: 'row', style: 'align-items:flex-end' }, h('div', { class: 'spark', role: 'img', 'aria-label': 'Score by round: ' + t.rounds.map(r => 'round ' + r.n + ' ' + f2(r.score)).join(', ') }, h('span', { class: 'tg', style: 'bottom:' + (100 * (+t.target || 0.2)) + '%' }), t.rounds.map(r => h('i', { class: r.score != null && r.score < +t.target ? 'ok' : '', style: 'height:' + Math.max(4, 100 * (r.score || 0)) + '%', title: 'Round ' + r.n + (r.label ? ' (' + r.label + ')' : '') + ': ' + f2(r.score) }))), h('div', { class: 'hint in' }, t.rounds.map(r => 'Round ' + r.n + (r.label ? ' (' + r.label + ')' : '') + ': ' + f2(r.score) + ', ' + r.changes + ' change' + (r.changes === 1 ? '' : 's') + ' after it').join(' · '))) : null;
  return [
    h('section', { class: 'card' }, h('h2', null, 'Where the next round is heading'),
      h('div', { class: 'ttiles' }, tile(f2(t.score !== '' ? +t.score : lastScore(t).s), 'last round'), tile(projText(p), 'projected next round', p.hi != null && p.hi < +t.target ? 'good' : 'warn'), tile('under ' + f2(+t.target), 'target', 'good'), tile(liveN, 'changes this round'), tile(openN, 'Claude suggestions still waiting')), hist),
    h('section', { class: 'card' }, h('div', { class: 'row', style: 'margin-top:0' }, h('h2', { style: 'margin:0' }, 'Change log, round ' + t.round), h('span', { class: 'grow' }), h('button', { class: 'btn sm ghost', onclick: () => compare(t) }, 'Compare start and now'), h('button', { class: 'btn sm ghost', disabled: !t.log.length, onclick: () => saveFile(stem(t) + '-change-log.md', logText(t)) }, 'Download the log')),
      h('p', { class: 'hint' }, 'Every change to your prompt and rubric, newest first, with who made it. An undone change stays listed.'), logEl),
    h('section', { class: 'card' }, h('h2', null, 'Plan for the next iteration'), h('p', { class: 'hint' }, 'Claude pulls the round together: what to put into the prompt, the rubric, the input files and the list of output files. It is advice to weigh. It changes nothing.'),
      t.brief ? h('div', { class: 'clbox' }, h('div', { class: 'ch' }, SPARK + ' Claude’s plan', h('span', { class: 'grow' }), t.brief.text ? h('button', { class: 'link', onclick: () => copy(t.brief.text, 'Plan copied.') }, 'Copy') : null), h('pre', { id: 'itBrief' }, t.brief.text)) : null,
      claudeBar('brief', t.brief ? 'Write the plan again' : 'Write the plan with Claude', askBrief)),
    h('section', { class: 'card' }, h('h2', null, 'Take it to the platform'), h('p', { class: 'hint' }, 'The rubric file uses the same columns you loaded: criterion, score, tags, forms. Dropped rows are left out.'),
      h('div', { class: 'row' }, h('button', { class: 'btn', onclick: () => copy(joinPrompt(t), 'Prompt copied.') }, 'Copy the prompt'), h('button', { class: 'btn ghost', onclick: () => saveFile(stem(t) + '-prompt-round-' + (t.round + 1) + '.md', joinPrompt(t)) }, 'Prompt as a file'), h('button', { class: 'btn', onclick: () => saveFile(stem(t) + '-rubric-round-' + (t.round + 1) + '.csv', rubricCsv(t)) }, 'Rubric as CSV'), h('button', { class: 'btn ghost', onclick: () => copy(rubricCsv(t), 'Rubric copied as CSV.') }, 'Copy the rubric')),
      openN ? h('div', { class: 'tip' }, openN + ' Claude suggestion' + (openN > 1 ? 's are' : ' is') + ' still waiting. Suggestions you have not accepted are not in these files.') : null),
    h('section', { class: 'card' }, h('h2', null, 'Close this round'), h('p', { class: 'hint' }, 'Once you have sent the new prompt and rubric for grading, close the round. The page keeps a snapshot of what was graded and its score, your current text becomes the new starting point, and the first step waits for the next report. The change log is kept.'),
      h('div', { class: 'row' }, h('button', { class: 'btn', onclick: e => { const b = e.currentTarget; if (b.dataset.sure) closeRound(t); else { b.dataset.sure = 1; b.textContent = 'Press again to close round ' + t.round; setTimeout(() => { if (b.isConnected) { delete b.dataset.sure; b.textContent = 'Close round ' + t.round + ' and start round ' + (t.round + 1); } }, 4000); } } }, 'Close round ' + t.round + ' and start round ' + (t.round + 1))))
  ];
}

/* ---------- home ---------- */
function newTask(o) { const t = Object.assign({ id: uid('t'), title: '', target: 0.2, round: 1, roundLabel: '', score: '', segs: [], base: { prompt: '', rows: [] }, rows: [], sugs: [], log: [], quality: [], outs: [], assess: null, brief: null, rounds: [], focus: '', outNotes: '', promptFrom: '', rubricFrom: '', created: Date.now(), updated: Date.now() }, o || {}); IT.tasks[t.id] = t; IT.order.unshift(t.id); return t; }
function fromSeed(o) {
  const t = newTask({ id: o.id, title: o.title, round: o.round || 1, roundLabel: o.roundLabel || '', score: o.score, target: o.target || 0.2 }); setPrompt(t, o.prompt); t.promptFrom = o.promptFrom || ''; setRows(t, o.rows, o.rubricFrom || 'seed');
  t.quality = (o.quality || []).map(q => mkQ(Object.assign({}, q, { rows: (q.rows || []).map(n => t.rows[n - 1]).filter(Boolean).map(r => r.id), rowsBy: 'claude' })));
  for (const [k, list] of Object.entries(o.tri || {})) for (const n of list) { const r = t.rows[n - 1]; if (r) { r.tri = k; r.triBy = 'claude'; r.triWhy = (o.triWhy || {})[n] || ''; } }
  touch(t); return t;
}
function seedCheck() { if (IT.seed !== undefined) return; IT.seed = null; fetch('iterate-seed.json').then(r => r.ok ? r.json() : null).then(o => { if (o && o.id) { IT.seed = o; if (!IT.cur) render(); } }).catch(() => { }); }
function renderHome() {
  const all = IT.order.map(id => IT.tasks[id]).filter(Boolean); seedCheck(); const sd = IT.seed && !IT.tasks[IT.seed.id] && !IT.deleted.includes(IT.seed.id) ? IT.seed : null;
  const pick = h('input', { type: 'file', accept: '.json', class: 'sr', onchange: async e => { const f = e.target.files[0]; e.target.value = ''; if (!f) return; try { const o = JSON.parse(await f.text()); if (!o || o.app !== 'rubric-iterate' || !o.tasks) throw 0; let k = 0; for (const [id, s] of Object.entries(o.tasks)) if (!IT.tasks[id]) { IT.tasks[id] = s; IT.order.push(id); IT.dirty.add(id); k++; } save(); flush(); render(); toast(k + ' task' + (k === 1 ? '' : 's') + ' added from the backup.'); } catch (x) { toast('That file is not a backup from this page.'); } } });
  return [
    sd ? h('section', { class: 'card', style: 'border-color:#9fdcc3' }, h('h2', null, 'Your latest graded round is ready to open'), h('p', null, h('b', null, sd.title), ' · ' + sd.roundLabel + ' · normalized score ' + f2(+sd.score) + ' · ' + sd.rows.length + ' rubric rows with their results · ' + sd.quality.length + ' quality notes'), h('p', { class: 'hint' }, 'Set up from the rubric file and the two report screenshots you shared.'), h('div', { class: 'row' }, h('button', { class: 'btn', onclick: () => { const t = fromSeed(sd); IT.cur = t.id; IT.step = 'read'; IT.filt = 'all'; render(); window.scrollTo(0, 0); } }, 'Open it'))) : null,
    h('section', { class: 'card' }, h('h2', null, 'Tasks in iteration', h('span', { class: 'grow' }), h('button', { class: 'btn sm', onclick: () => { const t = newTask(); IT.cur = t.id; IT.step = 'round'; touch(t); render(); } }, 'New task'), all.length ? h('button', { class: 'btn sm ghost', onclick: () => saveFile('rubric-iterate-backup.json', JSON.stringify({ app: 'rubric-iterate', v: 1, tasks: IT.tasks })) }, 'Download backup') : null, h('label', { class: 'btn sm ghost' }, 'Open a backup', pick)),
      h('p', { class: 'hint' }, 'One task is one prompt and its rubric, taken through graded rounds. Each round: plug in the grading report, read where the points went, look at what the model produced, revise the prompt and the rubric with Claude’s suggestions kept apart from your own words, then send the next version out.'),
      all.length ? h('div', { class: 'tcards' }, all.map(t => { const ls = lastScore(t), s = t.score !== '' ? +t.score : ls.s, n = t.sugs.filter(x => x.status === 'open').length; return h('button', { class: 'tcard', onclick: () => { IT.cur = t.id; IT.step = t.rows.length ? 'read' : 'round'; IT.filt = 'all'; render(); window.scrollTo(0, 0); } }, h('span', { class: 'stchip ' + (s != null && s < +t.target ? 'st-final' : 'st-rev') }, 'Round ' + t.round + (s != null ? ' · ' + f2(s) : ' · waiting for a report')), h('b', null, t.title || 'Untitled task'), h('span', { class: 'f' }, graded(t).length + ' rows · target under ' + f2(+t.target) + (n ? ' · ' + n + ' Claude suggestions waiting' : ''))); }))
        : h('p', { class: 'empty' }, 'No tasks yet.')),
    h('p', { class: 'privacy' }, h('span', { id: 'itSave' }), ' When you ask Claude for something here, the page sends it this task’s prompt, rubric rows, results and quality notes, and the text of the input files, and for the output check, the text of the output files. Pictures and video frames go to Claude only when you press a button that says so.')
  ];
}

/* ---------- frame ---------- */
const EXT = { steps: [], ctx: [], pre: [], post: [] };   /* extension registry: iterate-holes.js adds steps {key, label, after, render(t), badge(t)} and context blocks fn(t, N); iterate-ux.js adds functions that run before (pre) and after (post) each redraw */
const allSteps = () => { const L = STEPS.map(x => x.slice()); for (const x of EXT.steps) { const i = L.findIndex(y => y[0] === x.after); L.splice(i < 0 ? L.length : i + 1, 0, [x.key, x.label, x]); } return L; };
const STEPS = [['round', 'Round in'], ['read', 'Read the score'], ['outs', 'Model outputs'], ['prompt', 'Prompt'], ['rubric', 'Rubric'], ['next', 'Changes and next round']];
function go(k) { IT.step = k; IT.filt = 'all'; EDIT.id = EDIT.add = null; render(); window.scrollTo(0, 0); }
const band = () => h('div', { class: 'itband' }, h('b', null, 'Iteration Lab'), h('span', null, 'After a graded round: read the report, study the outputs, then revise. Your words stay yours. Claude only suggests.'));
function render() {
  const m = $('#tab-iterate'), t = cur(); if (!m) return; for (const f of EXT.pre) { try { f(); } catch (e) { } } sync(); closePop(); const y = window.scrollY; if (t) { t.ins = t.ins || []; t.refs = t.refs || []; t.outs = t.outs || []; }
  if (!t) { IT.cur = null; m.replaceChildren(band(), ...renderHome().flat(Infinity).filter(Boolean)); note(); for (const f of EXT.post) { try { f(null); } catch (e) { } } return; }
  const ls = lastScore(t), s = t.score !== '' ? +t.score : ls.s; const R = { round: stepRound, read: stepRead, outs: stepOuts, prompt: stepPrompt, rubric: stepRubric, next: stepNext }; EXT.steps.forEach(x => { R[x.key] = x.render; }); if (!R[IT.step]) IT.step = 'round'; const body = R[IT.step](t);
  const nP = openSugs(t, 'prompt').length, nR = openSugs(t, 'rubric').length;
  m.replaceChildren(band(),
    h('div', { class: 'row', style: 'margin:0 0 .6rem' }, h('button', { class: 'link', onclick: () => { IT.cur = null; render(); } }, '← All tasks'), h('h2', { style: 'margin:0' }, t.title || 'Untitled task'), h('span', { class: 'stchip st-ready' }, 'Round ' + t.round + (t.roundLabel ? ' · ' + t.roundLabel : '')), s != null ? h('span', { class: 'stchip ' + (s < +t.target ? 'st-final' : 'st-rev') }, f2(s) + ' → under ' + f2(+t.target)) : null, h('span', { class: 'grow' }),
      h('button', { class: 'btn sm ghost danger', onclick: e => { const b = e.currentTarget; if (b.dataset.sure) { delete IT.tasks[t.id]; IT.order = IT.order.filter(x => x !== t.id); IT.deleted.push(t.id); IT.dirty.delete(t.id); IT.cur = null; saveNow(); if (col() && IT.ready) dbSet('iterindex', index()).then(() => { IT.remote = index(); }).catch(() => { }); render(); toast('Task deleted.'); } else { b.dataset.sure = 1; b.textContent = 'Press again to delete'; setTimeout(() => { if (b.isConnected) { delete b.dataset.sure; b.textContent = 'Delete'; } }, 3500); } } }, 'Delete')),
    h('nav', { class: 'tsteps', 'aria-label': 'Steps' }, allSteps().map(([k, l, x], i) => { let b = ''; if (x && x.badge) { try { b = x.badge(t); } catch (e) { } } return h('button', { class: IT.step === k ? 'on' : '', 'aria-current': IT.step === k ? 'step' : null, onclick: () => go(k) }, h('span', { class: 'tnum' }, i + 1), l, (k === 'prompt' && nP) || (k === 'rubric' && nR) ? h('span', { class: 'tnum cl', title: 'Claude suggestions waiting' }, SPARK + ' ' + (k === 'prompt' ? nP : nR)) : null, b !== '' && b != null ? h('span', { class: 'tnum', style: 'background:var(--butter);color:var(--butter-ink)', title: x.badgeTitle || '' }, b) : null); })),
    h('section', { class: 'tstep' + (IT.shown !== t.id + IT.step ? ' in' : '') }, [body].flat(Infinity).filter(Boolean)));
  IT.shown = t.id + IT.step; window.scrollTo(0, y); note(); for (const f of EXT.post) { try { f(t); } catch (e) { } }
}
load(); window.addEventListener('pagehide', saveNow); window.renderIterate = render; window.__iterate = { IT, segment, joinPrompt, resultsFromText, resultsFromJson, qualityFromText, lastScore, proj, rubricCsv, ext: EXT,
  api: { h, uid, clip, clone, f2, num, toast, cur, touch, render, go, run, claudeBar, ctx, mkSug, rubricApply, live, act, graded, openSugs, rowNo, segNo, whoChip, tile, saveFile, copy, csvCell, stem, jaccard, tokset, normType, loose, pickFile, HITLAB, TRI, SPARK, STRAT, HOUSE, BUSY, ERR, MAN } };   /* api: what iterate-holes.js uses */
})();
