/* Rubric Garden: the Map tab. Loaded by index.html, which supplies the helpers and data it uses. */
document.head.append(Object.assign(document.createElement('style'), { textContent: `
/* map tab */
.mapgrid{display:grid;grid-template-columns:minmax(0,1fr) minmax(17rem,24rem);gap:1rem;align-items:start}
.mapbox{position:relative;height:clamp(24rem,calc(100vh - var(--topH) - 8rem),62rem);background:var(--glass-hi,#fff);-webkit-backdrop-filter:var(--blur,none);backdrop-filter:var(--blur,none);border:var(--edge,2px solid var(--line));border-radius:var(--r);overflow:hidden;box-shadow:var(--shadow)}
.mapcv{position:absolute;inset:0;width:100%;height:100%;touch-action:none;cursor:grab;display:block}
.maptip{position:absolute;pointer-events:none;background:var(--ink);color:#fff;font-size:.82rem;line-height:1.35;padding:.3rem .6rem;border-radius:10px;max-width:15rem;z-index:2}
#mapSide{max-height:clamp(24rem,calc(100vh - var(--topH) - 8rem),62rem);overflow:auto} #mapSide h3{margin-bottom:.5rem}
.mstat{display:flex;flex-wrap:wrap;gap:.4rem;margin-bottom:.4rem} .mstat span{background:rgba(255,255,255,.56);border:1px solid rgba(255,255,255,.82);border-radius:12px;padding:.15rem .6rem;font-size:.86rem} .mstat b{font-family:var(--display);font-size:1.05rem;color:var(--accent-deep)}
.mgrp{border-top:2px dashed var(--line);padding:.5rem 0 .3rem} .mgrp summary{cursor:pointer;font-family:var(--display);font-weight:500;display:flex;gap:.4rem;align-items:center} .mgrp .gn{background:var(--accent-soft)}
.mapi{display:flex;gap:.45rem;align-items:baseline;width:100%;text-align:left;border:0;background:none;padding:.25rem .35rem;border-radius:8px;cursor:pointer;font-size:.9rem;overflow-wrap:anywhere} .mapi:hover{background:var(--accent-soft)} .mapi small,.mai small{color:var(--ink2)}
.mdot{flex:none;width:.7rem;height:.7rem;border-radius:50%;display:inline-block;margin-right:.1rem;background:var(--c,#9a8aa0)}
.mdot.f5,.mdot.f4,.mdot.f6,.mdot.lf{width:.98rem;height:.98rem;border-radius:0;vertical-align:-.16rem;-webkit-mask-repeat:no-repeat;mask-repeat:no-repeat;-webkit-mask-position:center;mask-position:center;-webkit-mask-size:contain;mask-size:contain}
.mdot.f5,.mdot.f4,.mdot.f6{background:radial-gradient(circle,#ffe9a8 0 19%,transparent 21%),var(--c,#9a8aa0)}
.mdot.f5{-webkit-mask-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Ccircle cx='12.0' cy='5.7' r='5'/%3E%3Ccircle cx='18.0' cy='10.1' r='5'/%3E%3Ccircle cx='15.7' cy='17.1' r='5'/%3E%3Ccircle cx='8.3' cy='17.1' r='5'/%3E%3Ccircle cx='6.0' cy='10.1' r='5'/%3E%3Ccircle cx='12' cy='12' r='5'/%3E%3C/svg%3E");mask-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Ccircle cx='12.0' cy='5.7' r='5'/%3E%3Ccircle cx='18.0' cy='10.1' r='5'/%3E%3Ccircle cx='15.7' cy='17.1' r='5'/%3E%3Ccircle cx='8.3' cy='17.1' r='5'/%3E%3Ccircle cx='6.0' cy='10.1' r='5'/%3E%3Ccircle cx='12' cy='12' r='5'/%3E%3C/svg%3E")}
.mdot.f4{-webkit-mask-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Ccircle cx='12.0' cy='6.1' r='5.7'/%3E%3Ccircle cx='17.9' cy='12.0' r='5.7'/%3E%3Ccircle cx='12.0' cy='17.9' r='5.7'/%3E%3Ccircle cx='6.1' cy='12.0' r='5.7'/%3E%3Ccircle cx='12' cy='12' r='4'/%3E%3C/svg%3E");mask-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Ccircle cx='12.0' cy='6.1' r='5.7'/%3E%3Ccircle cx='17.9' cy='12.0' r='5.7'/%3E%3Ccircle cx='12.0' cy='17.9' r='5.7'/%3E%3Ccircle cx='6.1' cy='12.0' r='5.7'/%3E%3Ccircle cx='12' cy='12' r='4'/%3E%3C/svg%3E")}
.mdot.f6{-webkit-mask-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cellipse cx='12' cy='6.3' rx='3.1' ry='5.6' transform='rotate(0 12 12)'/%3E%3Cellipse cx='12' cy='6.3' rx='3.1' ry='5.6' transform='rotate(60 12 12)'/%3E%3Cellipse cx='12' cy='6.3' rx='3.1' ry='5.6' transform='rotate(120 12 12)'/%3E%3Cellipse cx='12' cy='6.3' rx='3.1' ry='5.6' transform='rotate(180 12 12)'/%3E%3Cellipse cx='12' cy='6.3' rx='3.1' ry='5.6' transform='rotate(240 12 12)'/%3E%3Cellipse cx='12' cy='6.3' rx='3.1' ry='5.6' transform='rotate(300 12 12)'/%3E%3Ccircle cx='12' cy='12' r='4'/%3E%3C/svg%3E");mask-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cellipse cx='12' cy='6.3' rx='3.1' ry='5.6' transform='rotate(0 12 12)'/%3E%3Cellipse cx='12' cy='6.3' rx='3.1' ry='5.6' transform='rotate(60 12 12)'/%3E%3Cellipse cx='12' cy='6.3' rx='3.1' ry='5.6' transform='rotate(120 12 12)'/%3E%3Cellipse cx='12' cy='6.3' rx='3.1' ry='5.6' transform='rotate(180 12 12)'/%3E%3Cellipse cx='12' cy='6.3' rx='3.1' ry='5.6' transform='rotate(240 12 12)'/%3E%3Cellipse cx='12' cy='6.3' rx='3.1' ry='5.6' transform='rotate(300 12 12)'/%3E%3Ccircle cx='12' cy='12' r='4'/%3E%3C/svg%3E")}
.mdot.lf{-webkit-mask-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M2 22C2 9 9 2 22 2C22 15 15 22 2 22Z'/%3E%3C/svg%3E");mask-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M2 22C2 9 9 2 22 2C22 15 15 22 2 22Z'/%3E%3C/svg%3E")}
.mdot.lf{width:.9rem;height:.9rem} .mleg .mdot{margin-right:.32rem}
.mbar{display:grid;grid-template-columns:5rem minmax(0,1fr) 2.4rem;gap:.5rem;align-items:center;font-size:.88rem;margin:.2rem 0} .mbar span:nth-child(2){background:rgba(170,100,110,.14);border-radius:99px;overflow:hidden} .mbar i{display:block;height:.6rem;border-radius:99px} .mbar span:last-child{text-align:right;font-variant-numeric:tabular-nums}
.mfull{font-size:1.02rem;font-weight:700;overflow-wrap:anywhere} .mrow,.mai{display:flex;gap:.45rem;align-items:baseline;font-size:.9rem;margin:.3rem 0;overflow-wrap:anywhere}
.mleg{display:flex;flex-wrap:wrap;gap:.3rem 1rem;font-size:.84rem;color:var(--ink2);margin-top:.6rem;align-items:center} .mln{display:inline-block;width:1.6rem;border-top:2px solid;vertical-align:middle;margin-right:.35rem}
.mthr{display:inline-flex;flex-wrap:wrap;align-items:center;gap:.35rem} .mthr input{accent-color:var(--accent);width:9rem}
#mapSide .eyebrow{font-size:.78rem;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:var(--accent-deep);margin-top:.5rem}
@media (max-width:900px){.mapgrid{grid-template-columns:minmax(0,1fr)} #mapSide{max-height:none}}
/* faint line-drawn flowers behind the map so the canvas is not a blank sheet */
.mapbox::before{content:"";position:absolute;inset:0;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 240 240'%3E%3Cg fill='none' stroke='%23b25f6c' stroke-width='1.3'%3E%3Cg transform='translate(52 56) rotate(10) scale(1.7)'%3E%3Cellipse cy='-11' rx='6' ry='8' transform='rotate(0)'/%3E%3Cellipse cy='-11' rx='6' ry='8' transform='rotate(72)'/%3E%3Cellipse cy='-11' rx='6' ry='8' transform='rotate(144)'/%3E%3Cellipse cy='-11' rx='6' ry='8' transform='rotate(216)'/%3E%3Cellipse cy='-11' rx='6' ry='8' transform='rotate(288)'/%3E%3Ccircle r='3.5'/%3E%3C/g%3E%3Cg transform='translate(172 44) rotate(0) scale(1.1)'%3E%3Cellipse cy='-11' rx='3.6' ry='8' transform='rotate(0)'/%3E%3Cellipse cy='-11' rx='3.6' ry='8' transform='rotate(60)'/%3E%3Cellipse cy='-11' rx='3.6' ry='8' transform='rotate(120)'/%3E%3Cellipse cy='-11' rx='3.6' ry='8' transform='rotate(180)'/%3E%3Cellipse cy='-11' rx='3.6' ry='8' transform='rotate(240)'/%3E%3Cellipse cy='-11' rx='3.6' ry='8' transform='rotate(300)'/%3E%3Ccircle r='3.5'/%3E%3C/g%3E%3Cg transform='translate(124 150) rotate(30) scale(1.9)'%3E%3Cellipse cy='-11' rx='7' ry='7.5' transform='rotate(0)'/%3E%3Cellipse cy='-11' rx='7' ry='7.5' transform='rotate(90)'/%3E%3Cellipse cy='-11' rx='7' ry='7.5' transform='rotate(180)'/%3E%3Cellipse cy='-11' rx='7' ry='7.5' transform='rotate(270)'/%3E%3Ccircle r='3.5'/%3E%3C/g%3E%3Cg transform='translate(34 184) rotate(15) scale(0.9)'%3E%3Cellipse cy='-11' rx='3.6' ry='8' transform='rotate(0)'/%3E%3Cellipse cy='-11' rx='3.6' ry='8' transform='rotate(60)'/%3E%3Cellipse cy='-11' rx='3.6' ry='8' transform='rotate(120)'/%3E%3Cellipse cy='-11' rx='3.6' ry='8' transform='rotate(180)'/%3E%3Cellipse cy='-11' rx='3.6' ry='8' transform='rotate(240)'/%3E%3Cellipse cy='-11' rx='3.6' ry='8' transform='rotate(300)'/%3E%3Ccircle r='3.5'/%3E%3C/g%3E%3Cg transform='translate(204 196) rotate(-20) scale(1.2)'%3E%3Cellipse cy='-11' rx='6' ry='8' transform='rotate(0)'/%3E%3Cellipse cy='-11' rx='6' ry='8' transform='rotate(72)'/%3E%3Cellipse cy='-11' rx='6' ry='8' transform='rotate(144)'/%3E%3Cellipse cy='-11' rx='6' ry='8' transform='rotate(216)'/%3E%3Cellipse cy='-11' rx='6' ry='8' transform='rotate(288)'/%3E%3Ccircle r='3.5'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E");background-size:240px 240px;opacity:.13;pointer-events:none}

/* dashboard view */
#tab-map>.dtiles,#tab-map>.dgrid,#tab-map>.dcard{margin-bottom:1rem}
.dtiles{display:grid;grid-template-columns:repeat(auto-fit,minmax(10.5rem,1fr));gap:.7rem}
.dtile{background:var(--glass-hi,#fff);border:var(--edge,2px solid var(--line));border-radius:20px;padding:.65rem .9rem;box-shadow:var(--lift,none)} .dtile b{display:block;font-family:var(--display);font-size:1.75rem;line-height:1.1;font-variant-numeric:tabular-nums} .dtile span{display:block;font-weight:700;font-size:.92rem} .dtile small{display:block;color:var(--ink2);font-size:.78rem}
.dgrid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:1rem} .dgrid .dcard{margin:0} .dcard h3{margin:0 0 .15rem}
.dbar,.dsent{display:grid;grid-template-columns:minmax(6rem,11rem) minmax(0,1fr) 5.2rem;gap:.6rem;align-items:center;font-size:.9rem;margin:.34rem 0}
.dsent{grid-template-columns:minmax(8rem,22rem) minmax(0,1fr) 2.6rem;width:100%;border:0;background:none;text-align:left;padding:.12rem .3rem;border-radius:8px;cursor:pointer;margin:.1rem 0} .dsent:hover{background:var(--accent-soft)}
.dl{overflow:hidden;text-overflow:ellipsis;white-space:nowrap} .dv{text-align:right;font-variant-numeric:tabular-nums;white-space:nowrap} .dv em{color:var(--ng-ink);font-size:.8rem}
.dtrk{display:block;height:.8rem;background:rgba(170,100,110,.12);border-radius:4px;overflow:hidden} .dtrk i{display:block;height:100%;border-radius:0 4px 4px 0}
.dtrk.stack{display:flex;gap:2px;background:none;min-width:0} .dtrk.stack i{border-radius:0} .dtrk.stack i:last-child{border-radius:0 4px 4px 0}
.dbar .dl{white-space:normal;overflow-wrap:anywhere} .dsents{max-height:30rem;overflow:auto}
.dcols{display:flex;align-items:flex-end;gap:.5rem;height:11rem;padding-top:1.2rem;border-bottom:1px solid var(--line)} .dcol{flex:1 1 0;height:100%;display:flex;flex-direction:column;justify-content:flex-end;align-items:center;position:relative} .dcol i{display:block;width:min(100%,2.6rem);border-radius:4px 4px 0 0;min-height:0} .dcol .dv{font-size:.8rem;text-align:center} .dcol .dx{position:absolute;top:100%;margin-top:.25rem;font-size:.8rem;color:var(--ink2);font-variant-numeric:tabular-nums}
.dcard:has(.dcols){padding-bottom:2.1rem}
@media (max-width:900px){.dgrid{grid-template-columns:minmax(0,1fr)} .dsent{grid-template-columns:minmax(6rem,11rem) minmax(0,1fr) 2.6rem}}
` }));
/* ============ tab: map (prompt sentences and rubric rows as a graph, with the gaps listed beside it) ============ */
const MAP = { mode: 'both', rub: 'project', thr: 50, group: 'type', q: '', sel: null, pos: new Map(), G: null, view: { x: 0, y: 0, k: 1 }, user: false, alpha: 0, raf: 0, cv: null, hover: null, ai: {}, aiBusy: false, aiErr: '', ro: null };
const MAPC = { hub: '#8c3f4e', src: '#6c5872', gap: '#e07a2f', thin: '#d9a400', ok: '#1f9d78', Explicit: '#d6457f', Implicit: '#6f63d2', Taste: '#1f9d78', other: '#9a8aa0', edge: '#d3aeb0', sim: '#6f63d2', est: '#8d7d93' };
const mapTypeColor = t => MAPC[t] && TYPES[t] ? MAPC[t] : MAPC.other;
const mapColor = n => n.kind === 'hub' ? MAPC.hub : n.kind === 'src' ? MAPC.src : n.kind === 'type' ? mapTypeColor(n.type) : n.kind === 'sent' ? MAPC[n.st] : mapTypeColor(n.type);
const mapShape = n => n.kind === 'sent' ? 'lf' : n.kind === 'row' ? ({ Explicit: 'f5', Implicit: 'f4', Taste: 'f6' }[n.type] || '') : '';
const mapTypeDot = t => h('i', { class: 'mdot ' + ({ Explicit: 'f5', Implicit: 'f4', Taste: 'f6' }[t] || ''), style: '--c:' + mapTypeColor(t) });
function mapFlower(c, x, y, r, type) {
  const k = type === 'Explicit' ? 5 : type === 'Implicit' ? 4 : 6, d = r * (k === 4 ? 0.7 : 0.74), pr = r * (k === 4 ? 0.7 : 0.62); c.beginPath();
  for (let i = 0; i < k; i++) { const a = -1.5708 + i * 6.2832 / k, px = x + Math.cos(a) * d, py = y + Math.sin(a) * d; if (k === 6) { const ex = x + Math.cos(a) * r * 0.68, ey = y + Math.sin(a) * r * 0.68; c.moveTo(ex + Math.cos(a) * r * 0.68, ey + Math.sin(a) * r * 0.68); c.ellipse(ex, ey, r * 0.68, r * 0.37, a, 0, 6.2832); } else { c.moveTo(px + pr, py); c.arc(px, py, pr, 0, 6.2832); } }
  c.moveTo(x + r * 0.5, y); c.arc(x, y, r * 0.5, 0, 6.2832); c.fill();
  c.fillStyle = '#ffe9a8'; c.beginPath(); c.arc(x, y, r * 0.36, 0, 6.2832); c.fill();
}
function mapLeaf(c, x, y, r) {
  const s = r * 1.15; c.beginPath(); c.moveTo(x - s, y + s); c.bezierCurveTo(x - s, y - s * 0.3, x - s * 0.3, y - s, x + s, y - s); c.bezierCurveTo(x + s, y + s * 0.3, x + s * 0.3, y + s, x - s, y + s); c.fill();
  c.strokeStyle = 'rgba(255,255,255,.7)'; c.lineWidth = Math.max(1, r * 0.16); c.beginPath(); c.moveTo(x - s * 0.72, y + s * 0.72); c.lineTo(x + s * 0.5, y - s * 0.5); c.stroke();
}
function mapGuess(tok, sents) {
  if (tok.size < 2) return null; let best = null, bs = 0;
  for (const n of sents) { let sh = 0; for (const x of tok) if (n.tok.has(x)) sh++; if (sh < 2) continue; const sc = sh / Math.min(tok.size, n.tok.size); if (sc > bs) { bs = sc; best = n; } }
  return bs >= 0.4 ? best : null;
}
function mapBuild() {
  const p = P(); const R = MAP.rub !== 'project' ? LIB.items[MAP.rub] : null; const mode = MAP.mode;
  const src = R ? R.rows.filter(r => String(r.text || '').trim()).map(r => ({ id: r.id, text: r.text, type: r.type || '', pts: r.pts, neg: +r.pts < 0, sk: null })) : p.rows.map(r => ({ id: r.id, text: r.text, type: r.type || '', pts: r.pts, neg: !!r.neg, sk: r.sk || [], from: r.src || '' }));
  const nodes = [], edges = [], by = new Map();
  const add = n => { n.deg = 0; n.nb = new Set(); by.set(n.id, n); nodes.push(n); return n; };
  const link = (a, b, kind, w) => { if (!a || !b || a === b || a.nb.has(b.id)) return; edges.push({ a, b, kind, w: w || 0 }); a.deg++; b.deg++; a.nb.add(b.id); b.nb.add(a.id); };
  const rubName = R ? R.name : 'My rubric'; const root = add({ id: 'root', kind: 'hub', text: mode === 'rubric' ? rubName : p.name, r: 15 });
  const sents = [];
  const srcs = sourcesOf(p).filter(s => sentsOf(s).length);
  for (const s of srcs) {
    const hubN = mode === 'rubric' ? null : srcs.length > 1 ? add({ id: 'src:' + s.id, kind: 'src', text: s.name, r: 10 }) : root; if (hubN) link(root, hubN, 'tree');
    for (const x of sentsOf(s)) { const key = s.id + ':' + x.key; if (sents.some(n => n.key === key)) continue; const n = { id: 's:' + key, kind: 'sent', text: x.text, key, src: s.id, i: x.i, rows: [], r: 6, tok: tokset(x.text) }; sents.push(n); if (hubN) { add(n); link(hubN, n, 'tree'); } }
  }
  const sk = new Map(sents.map(n => [n.key, n])); const rows = []; let loose = null;
  for (const r of src) {
    r.tok = tokset(r.text); r.est = !r.sk; const g = r.est ? mapGuess(r.tok, sents) : null;
    r.sents = r.est ? (g ? [g] : []) : [...new Set(r.sk.map(k => sk.get(k)).filter(Boolean))]; for (const t of r.sents) t.rows.push(r); rows.push(r);
    if (mode === 'prompt') continue;
    const n = add({ id: 'r:' + r.id, kind: 'row', text: r.text, type: r.type, neg: r.neg, row: r, r: 5.2 + Math.min(4, Math.abs(+r.pts) || 1) * 0.6 }); r.node = n;
    if (mode === 'both') { if (r.sents.length) for (const t of r.sents) link(t, n, r.est ? 'est' : 'tree'); else { loose = loose || add({ id: 'loose', kind: 'src', text: 'Not tied to a sentence', r: 10 }); link(root, loose, 'tree'); link(loose, n, 'tree'); } }
    else if (MAP.group === 'type') { const id = 't:' + (r.type || ''); const t = by.get(id) || add({ id, kind: 'type', type: r.type, text: r.type || 'No type', r: 11 }); link(root, t, 'tree'); link(t, n, 'tree'); }
  }
  for (const n of sents) { n.types = new Set(n.rows.map(r => r.type || 'No type')); n.st = !n.rows.length ? 'gap' : n.types.size < 2 ? 'thin' : 'ok'; n.r = 6 + Math.min(6, n.rows.length * 0.8); }
  let sim = [], skipped = false;
  if (mode !== 'prompt') {
    if (rows.length > 1500) skipped = true;
    else for (let i = 1; i < rows.length; i++) for (let j = 0; j < i; j++) { if (rows[i].tok.size < 3 || rows[j].tok.size < 3) continue; const s = jaccard(rows[i].tok, rows[j].tok); if (s * 100 >= MAP.thr) sim.push([rows[i].node, rows[j].node, s]); }
    sim.sort((a, b) => b[2] - a[2]); sim = sim.slice(0, 5000); for (const [a, b, s] of sim) link(a, b, 'sim', s);
  }
  const par = new Map(); const find = x => { while (par.has(x) && par.get(x) !== x) x = par.get(x); return x; };
  for (const [a, b] of sim) { const fa = find(a.id), fb = find(b.id); par.set(fa, fa); par.set(fb, fa); }
  const cl = new Map(); for (const [a, b] of sim) for (const n of [a, b]) { const f = find(n.id); (cl.get(f) || cl.set(f, new Set()).get(f)).add(n); }
  const clusters = [...cl.values()].map(s => [...s]).sort((a, b) => b.length - a.length);
  return { p, R, rubName, mode, nodes, edges, by, root, sents, rows, clusters, skipped };
}
function mapSeed(G) {
  const tree = new Map(); const push = (a, b) => (tree.get(a.id) || tree.set(a.id, []).get(a.id)).push(b);
  for (const e of G.edges) if (e.kind !== 'sim') { push(e.a, e.b); push(e.b, e.a); }
  const kids = new Map(), seen = new Set(['root']), q = [G.root]; G.root.depth = 0;
  while (q.length) { const n = q.shift(); const ks = (tree.get(n.id) || []).filter(k => !seen.has(k.id)); for (const k of ks) { seen.add(k.id); k.depth = n.depth + 1; q.push(k); } kids.set(n.id, ks); }
  const lv = n => n.lv || (n.lv = (kids.get(n.id) || []).reduce((a, k) => a + lv(k), 0) || 1);
  const place = (n, a0, a1) => { const a = (a0 + a1) / 2, rad = n.depth * 140; n.sx = Math.cos(a) * rad; n.sy = Math.sin(a) * rad; let t = a0; for (const k of kids.get(n.id) || []) { const w = (a1 - a0) * lv(k) / lv(n); place(k, t, t + w); t += w; } };
  place(G.root, 0, Math.PI * 2);
  let m = 0, old = 0; for (const n of G.nodes) { if (!seen.has(n.id)) { const a = m * 2.39996, rad = 50 + 26 * Math.sqrt(m++); n.sx = Math.cos(a) * rad; n.sy = Math.sin(a) * rad; } const o = MAP.pos.get(n.id); if (o) old++; n.x = o ? o.x : n.sx; n.y = o ? o.y : n.sy; n.vx = n.vy = 0; }
  return G.nodes.length && old === G.nodes.length;
}
function mapTick(G, alpha) {
  const N = G.nodes, cell = 170, grid = new Map();
  for (const n of N) { const k = Math.floor(n.x / cell) + ':' + Math.floor(n.y / cell); (grid.get(k) || grid.set(k, []).get(k)).push(n); }
  for (const n of N) {
    const cx = Math.floor(n.x / cell), cy = Math.floor(n.y / cell);
    for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) {
      const b = grid.get((cx + i) + ':' + (cy + j)); if (!b) continue;
      for (const m of b) { if (m === n) continue; let dx = n.x - m.x, dy = n.y - m.y, d2 = dx * dx + dy * dy; if (d2 > cell * cell) continue; if (d2 < 4) { dx = Math.random() - 0.5; dy = Math.random() - 0.5; d2 = 4; } const f = (n.kind === 'row' && m.kind === 'row' ? 150 : 420) * alpha / d2; n.vx += dx * f; n.vy += dy * f; }
    }
    n.vx -= n.x * 0.012 * alpha; n.vy -= n.y * 0.012 * alpha;
  }
  for (const e of G.edges) {
    const a = e.a, b = e.b; const rowE = a.kind === 'row' || b.kind === 'row';
    const L = e.kind === 'sim' ? 26 : e.kind === 'est' ? 44 : rowE ? 40 : (a.kind === 'sent' || b.kind === 'sent') ? 100 : 170;
    const st = (e.kind === 'sim' ? 0.25 + 0.5 * e.w : e.kind === 'est' ? 0.5 : 0.9) / Math.sqrt(Math.min(a.deg, b.deg));
    let dx = b.x + b.vx - a.x - a.vx, dy = b.y + b.vy - a.y - a.vy; const d = Math.sqrt(dx * dx + dy * dy) || 1; const l = (d - L) / d * alpha * st; dx *= l; dy *= l;
    const bias = a.deg / (a.deg + b.deg); b.vx -= dx * bias; b.vy -= dy * bias; a.vx += dx * (1 - bias); a.vy += dy * (1 - bias);
  }
  for (const n of N) { if (n.fx != null) { n.x = n.fx; n.y = n.fy; n.vx = n.vy = 0; } else { n.vx *= 0.6; n.vy *= 0.6; n.x += n.vx; n.y += n.vy; } }
}
function mapFit() {
  const cv = MAP.cv, G = MAP.G; if (!cv || !G || !G.nodes.length) return; const W = cv.clientWidth, H = cv.clientHeight; if (!W || !H) return;
  let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity; for (const n of G.nodes) { x0 = Math.min(x0, n.x); y0 = Math.min(y0, n.y); x1 = Math.max(x1, n.x); y1 = Math.max(y1, n.y); }
  const k = Math.max(0.12, Math.min(W / (x1 - x0 + 120), H / (y1 - y0 + 110), 1.5)); MAP.view = { k, x: W / 2 - (x0 + x1) / 2 * k, y: H / 2 - (y0 + y1) / 2 * k };
}
const mapR = n => n.r * Math.max(0.55, Math.min(1.9, Math.sqrt(MAP.view.k)));
function mapHot() {
  const G = MAP.G; const hv = MAP.hover && G.by.get(MAP.hover); if (hv) return new Set([hv.id, ...hv.nb]);
  if (MAP.sel) { const s = new Set(MAP.sel.ids); if (s.size === 1) { const n = G.by.get([...s][0]); if (n) for (const x of n.nb) s.add(x); } return s; }
  const q = MAP.q.trim().toLowerCase(); if (q) return new Set(G.nodes.filter(n => n.text.toLowerCase().includes(q)).map(n => n.id));
  return null;
}
function mapDraw() {
  const cv = MAP.cv, G = MAP.G; if (!cv || !G) return; const dpr = window.devicePixelRatio || 1, W = cv.clientWidth, H = cv.clientHeight; if (!W || !H) return;
  if (cv.width !== Math.round(W * dpr) || cv.height !== Math.round(H * dpr)) { cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); }
  const c = cv.getContext('2d'); c.setTransform(dpr, 0, 0, dpr, 0, 0); c.clearRect(0, 0, W, H);
  const v = MAP.view, X = n => n.x * v.k + v.x, Y = n => n.y * v.k + v.y; const hot = mapHot(); const sel = MAP.sel ? MAP.sel.ids : null;
  for (const e of G.edges) {
    const on = !hot || (hot.has(e.a.id) && hot.has(e.b.id)); c.globalAlpha = hot ? (on ? 0.95 : 0.07) : e.kind === 'sim' ? 0.5 : 0.85;
    c.strokeStyle = e.kind === 'sim' ? MAPC.sim : e.kind === 'est' ? MAPC.est : (hot && on ? '#a8646f' : MAPC.edge); c.lineWidth = e.kind === 'sim' ? 1 + e.w : hot && on ? 1.6 : 1.1;
    c.setLineDash(e.kind === 'sim' ? [5, 3] : e.kind === 'est' ? [1.5, 3.5] : []); c.beginPath(); c.moveTo(X(e.a), Y(e.a)); c.lineTo(X(e.b), Y(e.b)); c.stroke();
  }
  c.setLineDash([]); const labels = [];
  for (const n of G.nodes) {
    const x = X(n), y = Y(n), r = mapR(n); if (x < -40 || y < -40 || x > W + 40 || y > H + 40) continue; const on = !hot || hot.has(n.id);
    c.globalAlpha = on ? 1 : 0.14; c.fillStyle = mapColor(n); c.beginPath();
    if (n.kind === 'sent' && r >= 3) mapLeaf(c, x, y, r); else if (n.kind === 'row' && TYPES[n.type] && r >= 3.4) mapFlower(c, x, y, r, n.type); else { c.arc(x, y, r, 0, 6.2832); c.fill(); }
    if (n.kind === 'hub' || n.kind === 'src' || n.kind === 'type') { c.strokeStyle = '#fff'; c.lineWidth = 2; c.beginPath(); c.arc(x, y, r * 0.55, 0, 6.2832); c.stroke(); }
    if (n.neg) { c.strokeStyle = MAPC.gap; c.lineWidth = 2; c.beginPath(); c.arc(x, y, r * 1.38 + 1.5, 0, 6.2832); c.stroke(); }
    if (sel && sel.has(n.id)) { c.strokeStyle = '#3b2a3f'; c.lineWidth = 2.5; c.beginPath(); c.arc(x, y, r * 1.38 + 4, 0, 6.2832); c.stroke(); }
    const big = n.kind !== 'sent' && n.kind !== 'row'; if (on && (big || (hot && hot.size <= 45) || v.k >= 1.7)) labels.push([n, x, y + r * 1.38 + 13, big]);
  }
  c.globalAlpha = 1; c.textAlign = 'center'; c.lineJoin = 'round';
  const rank = l => (sel && sel.has(l[0].id) ? 0 : l[3] ? 1 : l[0].kind === 'sent' ? 2 : 3); labels.sort((a, b) => rank(a) - rank(b)); const boxes = [];
  for (const [n, x, y, big] of labels.slice(0, 220)) {
    c.font = (big ? '700 13px ' : '12px ') + 'Atkinson Hyperlegible, Segoe UI, sans-serif'; const t = clip(n.text, big ? 34 : 44), w = c.measureText(t).width / 2 + 4;
    if (boxes.some(b => Math.abs(b[0] - x) < b[2] + w && Math.abs(b[1] - y) < 15)) continue; boxes.push([x, y, w]);
    c.strokeStyle = 'rgba(255,255,255,.92)'; c.lineWidth = 4; c.strokeText(t, x, y); c.fillStyle = '#3b2a3f'; c.fillText(t, x, y);
  }
}
function mapRun() {
  if (MAP.raf) return;
  const loop = () => { MAP.raf = 0; if (!MAP.cv || !MAP.cv.isConnected || S.tab !== 'map') return; if (MAP.alpha > 0.012) { mapTick(MAP.G, MAP.alpha); MAP.alpha *= 0.975; if (!MAP.user) mapFit(); mapDraw(); MAP.raf = requestAnimationFrame(loop); } else mapDraw(); };
  MAP.raf = requestAnimationFrame(loop);
}
function mapHit(px, py) { const G = MAP.G, v = MAP.view; for (let i = G.nodes.length - 1; i >= 0; i--) { const n = G.nodes[i], dx = n.x * v.k + v.x - px, dy = n.y * v.k + v.y - py, r = mapR(n) + 5; if (dx * dx + dy * dy <= r * r) return n; } return null; }
function mapZoom(px, py, f) { const v = MAP.view, k = Math.max(0.12, Math.min(4, v.k * f)); v.x = px - (px - v.x) * k / v.k; v.y = py - (py - v.y) * k / v.k; v.k = k; MAP.user = true; mapDraw(); }
function mapSelect(ids, title) {
  MAP.sel = ids && ids.length ? { ids: new Set(ids), title: title || '' } : null; MAP.hover = null;
  if (ids && ids.length === 1 && MAP.cv) { const n = MAP.G.by.get(ids[0]), v = MAP.view, W = MAP.cv.clientWidth, H = MAP.cv.clientHeight; if (n) { const x = n.x * v.k + v.x, y = n.y * v.k + v.y; if (x < 30 || y < 30 || x > W - 30 || y > H - 30) { v.x = W / 2 - n.x * v.k; v.y = H / 2 - n.y * v.k; MAP.user = true; } } }
  mapPanel(); mapDraw();
}
function mapWire(cv, tip) {
  let st = null; const at = e => { const b = cv.getBoundingClientRect(); return [e.clientX - b.left, e.clientY - b.top]; };
  cv.addEventListener('pointerdown', e => { const [x, y] = at(e); const n = mapHit(x, y); st = { x, y, n, vx: MAP.view.x, vy: MAP.view.y, moved: false }; try { cv.setPointerCapture(e.pointerId); } catch (x) { } tip.hidden = true; });
  cv.addEventListener('pointermove', e => {
    const [x, y] = at(e);
    if (st) {
      if (Math.abs(x - st.x) + Math.abs(y - st.y) > 4) st.moved = true; if (!st.moved) return;
      if (st.n) { st.n.fx = (x - MAP.view.x) / MAP.view.k; st.n.fy = (y - MAP.view.y) / MAP.view.k; MAP.user = true; MAP.alpha = Math.max(MAP.alpha, 0.22); mapRun(); }
      else { MAP.view.x = st.vx + x - st.x; MAP.view.y = st.vy + y - st.y; MAP.user = true; mapDraw(); }
      return;
    }
    const n = mapHit(x, y); cv.style.cursor = n ? 'pointer' : 'grab'; const id = n ? n.id : null;
    if (n) { tip.textContent = clip(n.text, 170); tip.hidden = false; tip.style.left = Math.min(x + 14, cv.clientWidth - 240) + 'px'; tip.style.top = (y + 16) + 'px'; } else tip.hidden = true;
    if (id !== MAP.hover) { MAP.hover = id; mapDraw(); }
  });
  const up = e => { if (!st) return; const s = st; st = null; if (s.n) { s.n.fx = null; s.n.fy = null; } if (!s.moved && e.type === 'pointerup') mapSelect(s.n ? [s.n.id] : null); };
  cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up);
  cv.addEventListener('pointerleave', () => { tip.hidden = true; if (MAP.hover) { MAP.hover = null; mapDraw(); } });
  cv.addEventListener('wheel', e => { e.preventDefault(); const [x, y] = at(e); mapZoom(x, y, Math.exp(-e.deltaY * 0.0015)); }, { passive: false });
}
async function mapAskGaps() {
  const G = MAP.G; if (!G || MAP.aiBusy) return; if (!CAP.sample) { toast(CAP.sampleKnown ? noClaudeMsg() : 'Still connecting to Claude. Try again in a few seconds.'); return; }
  const NL = String.fromCharCode(10); MAP.aiBusy = true; MAP.aiErr = ''; mapPanel();
  try {
    const ans = await CAP.sample.json([
      'You review a grading rubric against the task prompt it was written for. The rubric author wants to know what her rubric does not check yet.',
      '', 'TASK PROMPT:', G.p.prompt.slice(0, 30000) || '(no prompt was pasted)', notesText(G.p) ? NL + 'NOTES ON THE INPUT FILES:' + NL + notesText(G.p) : '',
      '', 'THE RUBRIC ROWS SO FAR (' + G.rows.length + '):', G.rows.slice(0, 400).map((r, i) => (i + 1) + '. [' + (r.type || 'no type') + '] ' + clip(r.text, 220)).join(NL) || '(none yet)',
      '', 'Explicit rows check what the prompt states outright. Implicit rows check what a capable specialist does unprompted, usually because the data forces it. Taste rows check expert judgement past both.',
      'List up to 10 gaps: things the prompt asks for, or that doing the task well needs, that no row above checks. Most important first. Do not list anything a row already covers.',
      'Reply with only a JSON array. Each item: {"gap":"<what is not checked yet, max 25 words>","sentence":"<the exact sentence of the prompt it comes from, copied word for word, or empty>","type":"Explicit|Implicit|Taste"}. Plain ASCII.'
    ].join(NL), { cache: false });
    MAP.ai[G.key] = { at: Date.now(), list: (Array.isArray(ans) ? ans : []).filter(x => x && x.gap).slice(0, 12).map(x => ({ gap: asciiClean(x.gap), type: libType(x.type), sent: String(x.sentence || '').trim() })) };
  } catch (e) { MAP.aiErr = errCopy(e); }
  MAP.aiBusy = false; mapPanel();
}
function mapPanel() {
  const box = $('#mapSide'), G = MAP.G; if (!box || !G) return;
  const dot = n => h('i', { class: 'mdot ' + mapShape(n), style: '--c:' + mapColor(n) });
  const item = (n, extra) => h('button', { class: 'mapi', onclick: () => mapSelect([n.id]) }, dot(n), h('span', null, clip(n.text, 120), extra ? h('small', null, ' ' + extra) : null));
  const list = (arr, f, max = 60) => [arr.slice(0, max).map(f), arr.length > max ? h('p', { class: 'empty sm' }, 'and ' + (arr.length - max) + ' more') : null];
  const grp = (title, n, open, ...kids) => h('details', { class: 'mgrp', open: open }, h('summary', null, title, h('span', { class: 'gn' }, n)), kids);
  const back = h('button', { class: 'link', onclick: () => mapSelect(null) }, '← Back to the overview');
  const sel = MAP.sel && [...MAP.sel.ids].map(id => G.by.get(id)).filter(Boolean);
  if (sel && sel.length > 1) { setKids(box, back, h('h3', null, MAP.sel.title || sel.length + ' nodes'), list(sel, n => item(n), 200)); return; }
  if (sel && sel.length === 1) {
    const n = sel[0]; const kids = [back, h('div', { class: 'eyebrow' }, { hub: 'Hub', src: 'Source', type: 'Row type', sent: 'Prompt sentence', row: 'Rubric row' }[n.kind]), h('p', { class: 'mfull' }, n.text)];
    if (n.kind === 'sent') {
      const tc = {}; n.rows.forEach(r => { const t = r.type || 'No type'; tc[t] = (tc[t] || 0) + 1; }); const miss = Object.keys(TYPES).filter(t => !tc[t]);
      kids.push(h('p', { class: 'hint' }, n.rows.length ? n.rows.length + ' row' + (n.rows.length > 1 ? 's' : '') + ': ' + Object.entries(tc).map(([t, k]) => k + ' ' + t).join(', ') + '.' + (miss.length ? ' Missing: ' + miss.join(', ') + '.' : '') + (G.R ? ' Matched by shared words, so treat these links as likely, not certain.' : '') : 'No row checks this sentence yet.'));
      kids.push(h('div', { class: 'row' }, h('button', { class: 'btn sm', onclick: () => { S.src = n.src; S.sel = { src: n.src, a: n.i, b: n.i }; GEN.err = ''; setTab('draft'); } }, 'Draft rows for this sentence')));
      if (n.rows.length && G.mode !== 'prompt') kids.push(grp('Rows written for it', n.rows.length, true, list(n.rows, r => item(r.node, r.type))));
      else if (n.rows.length) kids.push(grp('Rows written for it', n.rows.length, true, n.rows.slice(0, 60).map(r => h('p', { class: 'mrow' }, mapTypeDot(r.type), clip(r.text, 140)))));
    } else if (n.kind === 'row') {
      const r = n.row; kids.push(h('p', { class: 'hint' }, [r.type || 'No type', r.pts !== '' && r.pts != null ? r.pts + ' pts' : '', r.neg ? 'negative row' : ''].filter(Boolean).join(' · ')));
      kids.push(h('div', { class: 'row' }, G.R ? h('button', { class: 'btn sm', onclick: () => { LIB.cur = G.R.id; LIB.view = 'edit'; LIB.q = ''; setTab('library'); libFocus(r.id); } }, 'Edit in the library') : h('button', { class: 'btn sm', onclick: () => { S.filter.type = 'all'; S.filter.q = r.text.slice(0, 60); setTab('rubric'); } }, 'Open in My rubric')));
      if (G.mode === 'both') kids.push(grp(r.est ? 'Likely written for' : 'Written for', r.sents.length, true, r.sents.length ? r.sents.map(s => item(s)) : h('p', { class: 'empty sm' }, r.est ? 'No sentence shares enough words with this row.' : 'This row is not tied to a sentence.')));
      const alike = G.rows.filter(o => o !== r && o.tok.size > 2 && r.tok.size > 2).map(o => [o, jaccard(r.tok, o.tok)]).filter(x => x[1] >= 0.3).sort((a, b) => b[1] - a[1]).slice(0, 15);
      kids.push(grp('Rows that read alike', alike.length, true, alike.length ? [alike.map(([o, s]) => item(o.node, Math.round(s * 100) + '% alike')), h('div', { class: 'row' }, h('button', { class: 'btn sm ghost', onclick: () => mapSelect([n.id, ...alike.map(x => x[0].node.id)], 'Rows that read like the one you picked') }, 'Highlight all ' + (alike.length + 1) + ' on the map'))] : h('p', { class: 'empty sm' }, 'No other row shares 30% or more of its words.')));
    } else { const ks = [...n.nb].map(id => G.by.get(id)).filter(k => k && k.kind !== 'hub'); kids.push(grp('Connected', ks.length, true, list(ks, k => item(k)))); }
    setKids(box, kids); return;
  }
  const gaps = G.sents.filter(n => n.st === 'gap'), thin = G.sents.filter(n => n.st === 'thin'), cov = G.sents.length - gaps.length;
  const tc = {}; for (const r of G.rows) { const t = TYPES[r.type] ? r.type : 'No type'; tc[t] = (tc[t] || 0) + 1; } const nr = G.rows.length, neg = G.rows.filter(r => r.neg).length;
  const loose = G.mode === 'rubric' ? [] : G.rows.filter(r => !r.sents.length);
  const notes = []; if (nr >= 10) { for (const t of Object.keys(TYPES)) { const s = (tc[t] || 0) / nr; if (s < 0.1) notes.push(t + ' rows are ' + Math.round(s * 100) + '% of the rubric.'); } if (!neg) notes.push('There are no negative rows.'); } if (tc['No type']) notes.push(tc['No type'] + ' row' + (tc['No type'] > 1 ? 's have' : ' has') + ' no type set.');
  const ai = MAP.ai[G.key]; const findSent = t => t && (G.sents.find(s => s.text.trim() === t) || (t.length > 20 ? G.sents.find(s => s.text.includes(t) || t.includes(s.text)) : null));
  setKids(box,
    h('h3', null, 'Where the gaps are'),
    h('div', { class: 'mstat' }, G.sents.length ? h('span', null, h('b', null, cov + ' of ' + G.sents.length), ' sentences have rows') : null, h('span', null, h('b', null, nr), ' rows in ' + G.rubName), G.mode !== 'prompt' ? h('span', null, h('b', null, G.clusters.length), ' look-alike groups') : null),
    G.R && G.mode !== 'rubric' ? h('p', { class: 'hint' }, 'A library rubric carries no links to the prompt, so each row is matched to the sentence it shares the most words with. Read those links as likely, not certain.') : null,
    G.mode !== 'rubric' && G.sents.length ? grp('Sentences with no rows', gaps.length, true, gaps.length ? list(gaps, n => item(n)) : h('p', { class: 'empty sm' }, 'Every sentence has at least 1 row.')) : null,
    G.mode !== 'rubric' && thin.length ? grp('Sentences covered by 1 type only', thin.length, false, list(thin, n => item(n, '(' + [...n.types][0] + ' only, ' + n.rows.length + ')'))) : null,
    nr ? grp('Mix of row types', nr, true, ['Explicit', 'Implicit', 'Taste', 'No type'].filter(t => tc[t] || TYPES[t]).map(t => h('div', { class: 'mbar' }, h('span', null, t), h('span', null, h('i', { style: 'width:' + Math.max(1, 100 * (tc[t] || 0) / nr) + '%;background:' + mapTypeColor(t) })), h('span', null, tc[t] || 0))), h('div', { class: 'mbar' }, h('span', null, 'Negative'), h('span', null, h('i', { style: 'width:' + Math.max(1, 100 * neg / nr) + '%;background:' + MAPC.gap })), h('span', null, neg)), notes.map(x => h('p', { class: 'heads' }, x))) : null,
    G.mode !== 'prompt' && nr ? grp('Groups of rows that read alike', G.clusters.length, false, G.skipped ? h('p', { class: 'empty sm' }, 'This rubric has too many rows to compare them all here.') : G.clusters.length ? list(G.clusters, g => h('button', { class: 'mapi', onclick: () => mapSelect(g.map(n => n.id), g.length + ' rows that read alike') }, h('b', null, g.length), h('span', null, clip(g[0].text, 100))), 40) : h('p', { class: 'empty sm' }, 'No 2 rows share ' + MAP.thr + '% of their words. Lower the slider to cast a wider net.')) : null,
    loose.length ? grp(G.R ? 'Rows that match no sentence' : 'Rows not tied to a sentence', loose.length, false, G.mode === 'both' ? list(loose, r => item(r.node)) : h('p', { class: 'empty sm' }, 'Switch to Prompt + rubric to see them.')) : null,
    isManual() ? null : h('details', { class: 'mgrp', open: true }, h('summary', null, 'What Claude thinks is missing', ai ? h('span', { class: 'gn' }, ai.list.length) : null),
      ai ? (ai.list.length ? ai.list.map(g => { const s = findSent(g.sent); return h('div', { class: 'mai' }, mapTypeDot(g.type), h('span', null, g.gap, ' ', h('small', null, g.type), s ? h('button', { class: 'link', onclick: () => mapSelect([s.id]) }, 'show sentence') : null)); }) : h('p', { class: 'empty sm' }, 'Claude found nothing to add.')) : h('p', { class: 'hint' }, 'The lists above are counts. This asks Claude to read the prompt next to the rows and name what no row checks yet. Treat the answer as leads to check.'),
      MAP.aiErr ? h('div', { class: 'errbox' }, MAP.aiErr) : null,
      h('div', { class: 'row' }, MAP.aiBusy ? h('span', { class: 'working' }, h('span', { class: 'spin' }), 'Reading the prompt and ' + nr + ' rows') : h('button', { class: 'btn sm', disabled: !G.p.prompt.trim() && !nr, onclick: mapAskGaps }, ai ? 'Ask again' : 'Ask Claude for gaps'))));
}
/* the dashboard view: the same prompt and rubric as counts and bars */
function mapDash(G) {
  const rows = G.rows, n = rows.length, sents = G.sents; const T = ['Explicit', 'Implicit', 'Taste']; const tOf = r => TYPES[r.type] ? r.type : 'No type';
  const cnt = {}, pts = {}; let neg = 0, negPts = 0, total = 0; for (const r of rows) { const t = tOf(r), v = +r.pts || 0; cnt[t] = (cnt[t] || 0) + 1; if (v > 0) { pts[t] = (pts[t] || 0) + v; total += v; } if (r.neg || v < 0) { neg++; negPts += Math.abs(v); } }
  const cov = sents.filter(x => x.rows.length).length; const kinds = {}; let flagged = 0;
  for (const r of rows) { const f = lintRow(r.text); if (f.length) flagged++; for (const x of f) { const k = x.replace(/ ".*$/, '').replace(/ \(.*$/, ''); kinds[k] = (kinds[k] || 0) + 1; } }
  const tile = (big, lab, sub) => h('div', { class: 'dtile' }, h('b', null, big), h('span', null, lab), sub ? h('small', null, sub) : null);
  const bar = (lab, v, max, color, extra) => h('div', { class: 'dbar', title: lab + ': ' + v }, h('span', { class: 'dl' }, lab), h('span', { class: 'dtrk' }, h('i', { style: 'width:' + (max ? Math.max(v ? 1.5 : 0, 100 * v / max) : 0) + '%;background:' + color })), h('span', { class: 'dv' }, v + (extra || '')));
  const card = (title, sub, ...kids) => h('section', { class: 'card dcard' }, h('h3', null, title), sub ? h('p', { class: 'hint' }, sub) : null, kids);
  const none = t => h('p', { class: 'empty sm' }, t);
  const tl = [...T, 'No type'].filter(t => cnt[t] || TYPES[t]); const maxC = Math.max(1, ...tl.map(t => cnt[t] || 0)), maxP = Math.max(1, ...tl.map(t => pts[t] || 0), negPts);
  const legend = h('div', { class: 'mleg', style: 'margin:0 0 .5rem' }, T.map(t => h('span', null, mapTypeDot(t), t)), h('span', null, h('i', { class: 'mdot', style: '--c:' + MAPC.other }), 'No type'));
  const maxS = Math.max(1, ...sents.map(x => x.rows.length));
  const sentRow = x => { const c = {}; x.rows.forEach(r => { const t = tOf(r); c[t] = (c[t] || 0) + 1; });
    return h('button', { class: 'dsent', title: x.text + ' : ' + (x.rows.length ? [...T, 'No type'].filter(t => c[t]).map(t => c[t] + ' ' + t).join(', ') : 'no rows'), onclick: () => { MAP.dash = false; if (MAP.mode === 'rubric') MAP.mode = 'both'; renderMap(); if (MAP.G.by.has(x.id)) mapSelect([x.id]); } },
      h('span', { class: 'dl' }, h('b', null, (sents.indexOf(x) + 1) + '. '), clip(x.text, 70)), h('span', { class: 'dtrk stack', style: 'width:' + (100 * x.rows.length / maxS) + '%' }, [...T, 'No type'].filter(t => c[t]).map(t => h('i', { style: 'flex:' + c[t] + ';background:' + mapTypeColor(t) }))), h('span', { class: 'dv' }, x.rows.length ? x.rows.length : h('em', null, 'none'))); };
  const vals = [-3, -2, -1, 1, 2, 3, 4]; const dist = Object.fromEntries(vals.map(v => [v, 0])); let other = 0, blank = 0; for (const r of rows) { if (r.pts === '' || r.pts == null) blank++; else if (dist[+r.pts] != null) dist[+r.pts]++; else other++; }
  const cols = [...vals.map(v => [(v > 0 ? '+' : '\u2212') + Math.abs(v), dist[v], v < 0 ? MAPC.gap : 'var(--accent)']), ['other', other, MAPC.other], ['none', blank, MAPC.other]].filter(c => c[1] || !isNaN(parseInt(c[0].replace('\u2212', '-'), 10))); const maxD = Math.max(1, ...cols.map(c => c[1]));
  const srcs = {}; for (const r of rows) { const k = r.from || 'Not recorded'; srcs[k] = (srcs[k] || 0) + 1; } const sl = Object.entries(srcs).sort((a, b) => b[1] - a[1]).slice(0, 12);
  const kl = Object.entries(kinds).sort((a, b) => b[1] - a[1]);
  return [
    h('div', { class: 'dtiles' }, tile(n, 'rows in ' + G.rubName), sents.length ? tile(cov + ' of ' + sents.length, 'sentences have rows', Math.round(100 * cov / sents.length) + '% covered' + (G.R ? ', matched by wording' : '')) : null, tile(total, 'points on the table', negPts ? negPts + ' can be taken back' : null), tile(neg, 'negative rows', n ? Math.round(100 * neg / n) + '% of rows' : null), tile(G.clusters.length, 'look-alike groups', 'at ' + MAP.thr + '% shared words'), tile(flagged, 'rows with a heads-up', n ? Math.round(100 * flagged / n) + '% of rows' : null)),
    n ? h('div', { class: 'dgrid' },
      card('Rows by type', 'How many rows of each kind the rubric holds.', tl.map(t => bar(t, cnt[t] || 0, maxC, mapTypeColor(t), n ? ' \u00b7 ' + Math.round(100 * (cnt[t] || 0) / n) + '%' : ''))),
      card('Points by type', 'Where the weight sits. Negative rows are shown by the points they can take back.', tl.map(t => bar(t, pts[t] || 0, maxP, mapTypeColor(t), total ? ' \u00b7 ' + Math.round(100 * (pts[t] || 0) / total) + '%' : '')), bar('Negative', negPts, maxP, MAPC.gap)),
      card('How points are spread', 'Rows at each point value.', h('div', { class: 'dcols', role: 'img', 'aria-label': 'Rows at each point value: ' + cols.map(c => c[0] + ' points, ' + c[1] + ' rows').join('; ') }, cols.map(c => h('div', { class: 'dcol', title: c[0] + ' points: ' + c[1] + ' rows' }, h('span', { class: 'dv' }, c[1] || ''), h('i', { style: 'height:' + (100 * c[1] / maxD) + '%;background:' + c[2] }), h('span', { class: 'dx' }, c[0]))))),
      card('House-rule heads-ups', 'Rows that trip each automatic check. A row can trip more than one.', kl.length ? kl.map(([k, v]) => bar(k, v, kl[0][1], 'var(--accent)')) : none('No row trips a check.')),
      G.R ? null : card('Where the rows came from', 'Rows by the source they were written from.', sl.map(([k, v]) => bar(clip(k, 26), v, sl[0][1], 'var(--accent)'))))
      : h('div', { class: 'card start' }, h('h2', null, 'No rows to chart yet'), h('p', null, 'Add rows on the Draft tab, or pick a library rubric above.')),
    sents.length && n ? card('Rows per sentence', 'One bar per prompt sentence, in order, split by row type. Click a sentence to see it on the map.' + (G.R ? ' Library rows are matched to sentences by wording, so read these as likely.' : ''), legend, h('div', { class: 'dsents' }, sents.slice(0, 80).map(sentRow)), sents.length > 80 ? none('Showing the first 80 of ' + sents.length + ' sentences.') : null) : null
  ];
}
function renderMap() {
  const root = $('#tab-map'); if (!root) return; const p = P(); if (MAP.rub !== 'project' && !LIB.items[MAP.rub]) MAP.rub = 'project';
  const key = [p.id, MAP.mode, MAP.rub, MAP.group].join('|');
  if (MAP.G && MAP.G.key === key) for (const n of MAP.G.nodes) MAP.pos.set(n.id, { x: n.x, y: n.y }); else { MAP.pos.clear(); MAP.user = false; MAP.sel = null; }
  const G = MAP.G = mapBuild(); G.key = key; const kept = mapSeed(G); MAP.hover = null; if (MAP.sel) { const ids = [...MAP.sel.ids].filter(id => G.by.has(id)); MAP.sel = ids.length ? { ids: new Set(ids), title: MAP.sel.title } : null; }
  const still = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches; let a = kept ? 0.3 : 1; const pre = still ? 320 : kept ? 20 : 110; for (let i = 0; i < pre; i++) { mapTick(G, a); a *= 0.975; } MAP.alpha = still ? 0 : a;
  const again = () => renderMap(); const seg = (opts, cur, set) => h('span', { class: 'segc', role: 'group' }, opts.map(([k, l]) => h('button', { class: cur === k ? 'on' : '', 'aria-pressed': cur === k, onclick: () => { set(k); again(); } }, l)));
  const libs = LIB.order.filter(id => LIB.items[id]); const cv = h('canvas', { class: 'mapcv', role: 'img', 'aria-label': 'Map of prompt sentences and rubric rows. The same information is listed in the panel beside it.' }); const tip = h('div', { class: 'maptip', hidden: true });
  const thrLab = h('b', null, MAP.thr + '%'); const empty = G.nodes.length <= 1;
  const zoomBy = f => mapZoom(cv.clientWidth / 2, cv.clientHeight / 2, f);
  const lg = (cls, color, lab) => h('span', null, h('i', { class: 'mdot ' + cls, style: '--c:' + color }), lab); const ln = (style, color, lab) => h('span', null, h('i', { class: 'mln', style: 'border-top-style:' + style + ';border-color:' + color }), lab);
  setKids(root,
    h('div', { class: 'card tools' },
      h('div', { class: 'row' }, seg([['map', 'Map'], ['dash', 'Dashboard']], MAP.dash ? 'dash' : 'map', k => { MAP.dash = k === 'dash'; }), MAP.dash ? null : seg([['both', 'Prompt + rubric'], ['rubric', 'Rubric only'], ['prompt', 'Prompt only']], MAP.mode, k => { MAP.mode = k; }),
        h('label', { class: 'lab' }, 'Rubric ', h('select', { class: 'inp', onchange: e => { MAP.rub = e.target.value; again(); } }, h('option', { value: 'project', selected: MAP.rub === 'project' }, 'My rubric in this project (' + p.rows.length + ' rows)'), libs.map(id => h('option', { value: id, selected: MAP.rub === id }, 'Library: ' + LIB.items[id].name + ' (' + LIB.items[id].rows.length + ')')))),
        MAP.mode === 'rubric' ? h('label', { class: 'lab' }, 'Group rows by ', h('select', { class: 'inp', onchange: e => { MAP.group = e.target.value; again(); } }, [['type', 'their type'], ['sim', 'how alike they read']].map(([k, l]) => h('option', { value: k, selected: MAP.group === k }, l)))) : null,
        h('span', { class: 'grow' }), MAP.dash ? null : [h('label', { class: 'sr', for: 'mapQ' }, 'Find on the map'), h('input', { class: 'inp', id: 'mapQ', type: 'search', placeholder: 'Find on the map…', value: MAP.q, oninput: e => { MAP.q = e.target.value; mapDraw(); } })]),
      h('div', { class: 'row' }, MAP.mode !== 'prompt' ? h('label', { class: 'lab mthr' }, 'Link rows that share at least ', thrLab, ' of their words ', h('input', { type: 'range', min: 30, max: 90, step: 5, value: MAP.thr, oninput: e => { thrLab.textContent = e.target.value + '%'; }, onchange: e => { MAP.thr = +e.target.value; again(); } })) : null,
        h('span', { class: 'grow' }), MAP.dash ? null : [h('button', { class: 'btn sm ghost', onclick: () => { MAP.user = false; mapFit(); mapDraw(); } }, 'Fit to screen'), h('button', { class: 'btn sm ghost', 'aria-label': 'Zoom in', onclick: () => zoomBy(1.3) }, '+'), h('button', { class: 'btn sm ghost', 'aria-label': 'Zoom out', onclick: () => zoomBy(1 / 1.3) }, '−'),
        h('button', { class: 'btn sm ghost', onclick: () => { MAP.pos.clear(); MAP.G = null; again(); } }, 'Lay out again')]),
      h('p', { class: 'hint' }, MAP.dash ? 'The project picked at the top supplies the prompt. The numbers cover the rubric chosen above.' : 'The project picked at the top supplies the prompt. Click a node to light up everything connected to it. Drag a node to move it, drag the background to pan, scroll to zoom.')),
    !empty && MAP.dash ? mapDash(G) : null,
    empty ? h('div', { class: 'card start' }, h('h2', null, 'Nothing to map yet'), h('p', null, 'The map needs a prompt, a rubric, or both. Paste a prompt on the Load tab, add rows on the Draft tab, or upload a rubric in the Rubric library.'), h('div', { class: 'row' }, h('button', { class: 'btn', onclick: () => setTab('load') }, 'Go to Load'), h('button', { class: 'btn ghost', onclick: () => setTab('library') }, 'Go to Rubric library')))
      : MAP.dash ? null : h('div', { class: 'mapgrid' }, h('div', null, h('div', { class: 'mapbox' }, cv, tip),
        h('div', { class: 'mleg' }, MAP.mode !== 'rubric' ? [lg('lf', MAPC.gap, 'leaf: sentence with no rows'), lg('lf', MAPC.thin, 'sentence, 1 type'), lg('lf', MAPC.ok, 'sentence, 2+ types')] : null,
          MAP.mode !== 'prompt' ? [lg('f5', MAPC.Explicit, 'flower: Explicit row'), lg('f4', MAPC.Implicit, 'Implicit'), lg('f6', MAPC.Taste, 'Taste'), lg('', MAPC.other, 'bud: no type'), h('span', null, h('i', { class: 'mdot', style: 'background:transparent;box-shadow:inset 0 0 0 2px ' + MAPC.gap }), 'orange ring: negative'), ln('dashed', MAPC.sim, 'vine: rows read alike')] : null,
          MAP.mode === 'both' ? ln('solid', '#a8646f', 'stem: row written for sentence') : null, MAP.mode === 'both' && G.R ? ln('dotted', MAPC.est, 'likely match') : null)),
        h('aside', { class: 'card', id: 'mapSide' })));
  if (MAP.ro) MAP.ro.disconnect(); MAP.cv = empty || MAP.dash ? null : cv; if (!MAP.cv) return;
  mapWire(cv, tip); mapPanel(); if (!MAP.user) mapFit(); mapDraw(); mapRun();
  if (window.ResizeObserver) { MAP.ro = new ResizeObserver(() => { if (!MAP.user) mapFit(); mapDraw(); }); MAP.ro.observe(cv); }
}
