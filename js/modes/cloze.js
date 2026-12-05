import { h, shuffle } from '../ui.js';
import { UNITS } from '../data.js';
// 多益 Part 6 風格：一篇短文挖數個空格，考單字（詞彙／動詞變化）與文法（冠詞、代名詞、介系詞、動詞）
const G = [['der', 'die', 'das', 'den', 'dem'], ['ein', 'eine', 'einen', 'einem', 'einer'], ['mein', 'meine', 'meinen', 'meinem', 'meiner'],
  ['kein', 'keine', 'keinen', 'keinem', 'keiner'], ['ich', 'du', 'er', 'sie', 'wir', 'ihr'], ['bin', 'bist', 'ist', 'sind', 'seid'],
  ['habe', 'hast', 'hat', 'haben', 'habt'], ['in', 'an', 'auf', 'aus', 'bei', 'mit', 'nach', 'von', 'zu', 'für', 'um'], ['mir', 'mich', 'dir', 'dich']];
const POOL = UNITS.flatMap((u) => u.words.map((w) => w[2])).filter(Boolean);
const cap = (s) => s[0] === s[0].toUpperCase();
const split = (t) => { const m = t.match(/^([„“"(]*)(.*?)([.,!?;:”")]*)$/); return [m[1], m[2], m[3]]; };
const conj = (l) => { if (/\s/.test(l) || cap(l) || !l.endsWith('en')) return null; const s = l.slice(0, -2), e = /[td]$/.test(s) ? 'e' : ''; return [s + 'e', s + e + 'st', s + e + 't', s + 'en']; };
function make(text, u) {
  const toks = text.split(' ').map(split), byForm = new Map(u.words.filter((w) => w[2]).map((w) => [w[2], w])), cand = [];
  toks.forEach(([, c], i) => {
    const g = G.find((x) => x.includes(c.toLowerCase()));
    if (g || byForm.has(c)) cand.push({ i, w: byForm.get(c), g });
  });
  const pick = [];
  for (const c of shuffle(cand)) if (pick.length < 4 && pick.every((p) => Math.abs(p.i - c.i) > 1)) pick.push(c);
  const bl = pick.sort((a, b) => a.i - b.i).map((c) => {
    const ans = toks[c.i][1]; let d;
    if (c.w && !c.g) { const f = conj(c.w[0]); d = f ? f.filter((x) => x !== ans) : POOL.filter((x) => x !== ans && cap(x) === cap(ans)); }
    else d = c.g.filter((x) => x !== ans.toLowerCase()).map((x) => (cap(ans) ? x[0].toUpperCase() + x.slice(1) : x));
    return { i: c.i, ans, k: c.w ? c.w[0] : null, opts: shuffle([ans, ...shuffle([...new Set(d)]).slice(0, 3)]) };
  });
  return { toks, bl };
}
export default {
  id: 'cloze', name: '克漏字', icon: '🧩', ic: 'blank',
  build: (u) => [0, 1].map(() => make(u.read ? u.read.t : shuffle(u.words.filter((w) => w[3])).slice(0, 4).map((w) => w[3]).join(' '), u)).filter((it) => it.bl.length),
  render(box, it, done) {
    const res = [], at = (i) => it.bl.findIndex((b) => b.i === i), msg = h('p', { class: 'msg', 'aria-live': 'polite' });
    const text = it.toks.map(([a, c, p], i) => a + (at(i) < 0 ? c : `(${at(i) + 1}) _____`) + p).join(' ');
    const rows = it.bl.map((b, n) => {
      const btns = b.opts.map((o) => h('button', { class: 'opt', onclick: () => {
        btns.forEach((x) => { x.disabled = true; if (x.textContent === b.ans) x.classList.add('ok'); });
        if (o !== b.ans) btns.find((x) => x.textContent === o).classList.add('bad');
        res.push({ ok: o === b.ans, k: b.k });
        if (res.length === it.bl.length) { msg.className = 'msg ok'; msg.textContent = it.toks.map((t) => t.join('')).join(' '); done(res); }
      } }, o));
      return h('div', {}, h('b', {}, `(${n + 1})`), h('div', { class: 'opts' }, btns));
    });
    box.append(h('p', {}, '請為每個空格選出最適合的答案：'), h('p', { class: 'passage' }, text), ...rows, msg);
  },
};
