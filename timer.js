/* Rubric Garden: the work timer in the top bar. Earnings at a fixed hourly rate, and one glass flower for every full hour. */
(function () {
'use strict';
const box = document.getElementById('earn'); if (!box) return;
const RATE = 195, KEY = 'rubric-garden-timer-v1', HOUR = 3600000;
document.head.append(Object.assign(document.createElement('style'), { textContent: `
#earn{display:flex;align-items:center;gap:.7rem;padding:.35rem .8rem .4rem;border-radius:20px;background:var(--glass-hi);border:var(--edge);box-shadow:var(--lift)}
#earn .em{font-family:var(--display);font-weight:700;font-size:1.2rem;line-height:1.1;font-variant-numeric:tabular-nums;background:linear-gradient(120deg,#8c3f4e,#c9828a 55%,#a85563);-webkit-background-clip:text;background-clip:text;color:transparent}
#earn .er{font-size:.72rem;color:var(--ink2);white-space:nowrap}
#earn .et{font-variant-numeric:tabular-nums;font-weight:700;font-size:.95rem}
#earn .eb{display:flex;align-items:center;gap:.4rem;margin-top:.1rem}
#earn .eb button{border:1px solid rgba(255,255,255,.9);background:rgba(255,255,255,.6);border-radius:99px;padding:.05rem .6rem;font-size:.78rem;font-weight:700;color:var(--accent-deep);cursor:pointer;box-shadow:inset 0 1px 0 #fff} #earn .eb button:hover{background:#fff}
#earn .eb button.go{background:var(--gold);color:#fff;border-color:rgba(255,255,255,.5)}
#earn .ef{display:flex;align-items:center;gap:.15rem;flex-wrap:wrap;max-width:12.5rem;min-height:1.8rem} #earn .ef svg{width:1.8rem;height:1.8rem;flex:none;filter:drop-shadow(0 3px 4px rgba(110,52,62,.4))}
#earn .ef svg.new{animation:bloom .9s cubic-bezier(.3,1.6,.5,1)} @keyframes bloom{from{transform:scale(0) rotate(-90deg);opacity:0}to{transform:none;opacity:1}}
#earn .ef small{font-size:.74rem;color:var(--ink2);white-space:nowrap}
` }));
let st = { running: false, start: 0, acc: 0 }; try { Object.assign(st, JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) { }
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) { } };
const ms = () => st.acc + (st.running ? Date.now() - st.start : 0);
const p2 = n => String(n).padStart(2, '0');
const TINT = [['#f6b9c4', '#c9828a'], ['#cfc6fb', '#8f83e0'], ['#b9ecd6', '#55b896'], ['#ffd9b8', '#e3a06a']];
/* a glass flower: see-through petals with a bright rim and a highlight, in one of 3 blooms and 4 tints */
function flower(i, fresh) {
  const [a, b] = TINT[i % 4], k = [5, 4, 6][i % 3], id = 'gf' + i; let petals = '';
  for (let j = 0; j < k; j++) petals += '<ellipse cx="12" cy="6.4" rx="' + (k === 6 ? 3.1 : k === 4 ? 5 : 4.3) + '" ry="5.4" transform="rotate(' + (j * 360 / k) + ' 12 12)"/>';
  return '<svg viewBox="0 0 24 24" aria-hidden="true"' + (fresh ? ' class="new"' : '') + '><defs><radialGradient id="' + id + '" cx="35%" cy="30%" r="80%"><stop offset="0" stop-color="#fff" stop-opacity=".95"/><stop offset=".3" stop-color="' + a + '" stop-opacity=".9"/><stop offset="1" stop-color="' + b + '" stop-opacity=".95"/></radialGradient></defs><g fill="url(#' + id + ')" stroke="rgba(255,255,255,.9)" stroke-width=".7">' + petals + '</g><circle cx="12" cy="12" r="3" fill="#ffe9a8" stroke="rgba(255,255,255,.9)" stroke-width=".6"/><ellipse cx="10.9" cy="10.8" rx="1.1" ry=".7" fill="#fff" opacity=".85"/></svg>';
}
const el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; };
const money = el('div', 'em'), time = el('span', 'et'), go = el('button', '', ''), reset = el('button', '', 'Reset'), fl = el('div', 'ef');
const left = el('div'); left.append(money, el('div', 'er', 'earned at $' + RATE + ' an hour'));
const mid = el('div'); const eb = el('div', 'eb'); eb.append(go, reset); mid.append(time, eb);
go.type = reset.type = 'button'; fl.setAttribute('role', 'img'); box.setAttribute('aria-label', 'Work timer'); box.append(left, mid, fl);
let shown = -1;
function paint() {
  const t = ms(), s = Math.floor(t / 1000), hrs = Math.floor(t / HOUR);
  money.textContent = '$' + (t / HOUR * RATE).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  time.textContent = p2(Math.floor(s / 3600)) + ':' + p2(Math.floor(s / 60) % 60) + ':' + p2(s % 60);
  go.textContent = st.running ? 'Pause' : t ? 'Resume' : 'Start'; go.className = st.running ? '' : 'go';
  if (hrs !== shown) {
    const fresh = shown >= 0 && hrs > shown; const from = Math.max(0, hrs - 10); let html = ''; for (let i = from; i < hrs; i++) html += flower(i, fresh && i === hrs - 1);
    fl.innerHTML = html; if (hrs > 10) fl.append(el('small', '', hrs + ' in all'));
    /* nothing is said before the first hour, so the first flower is a surprise: the flower area stays hidden and unnamed until one has bloomed */
    fl.hidden = !hrs; if (hrs) fl.setAttribute('aria-label', hrs + ' glass flower' + (hrs === 1 ? '' : 's') + ' earned, one per hour'); else fl.removeAttribute('aria-label');
    if (fresh && typeof toast === 'function') toast('Hour ' + hrs + ' done. A new glass flower bloomed.');
    shown = hrs;
  }
}
go.addEventListener('click', () => { if (st.running) { st.acc = ms(); st.running = false; } else { st.start = Date.now(); st.running = true; } save(); paint(); });
reset.addEventListener('click', () => { if (reset.dataset.sure) { st = { running: false, start: 0, acc: 0 }; save(); delete reset.dataset.sure; reset.textContent = 'Reset'; shown = -1; paint(); } else { reset.dataset.sure = 1; reset.textContent = 'Sure?'; setTimeout(() => { delete reset.dataset.sure; reset.textContent = 'Reset'; }, 3000); } });
paint(); setInterval(paint, 1000);
})();
