import { h, shuffle } from '../ui.js';
import { UNITS } from '../data.js';
const pool = UNITS.flatMap((u) => u.words.map((w) => w[2]));
export default {
  id: 'cloze', name: '克漏字', icon: '🧩',
  build: (u) => shuffle(u.words.filter((w) => w[3])),
  render(box, w, done) {
    const [, zh, a, s, sz] = w, at = s.indexOf(a);
    const wrong = shuffle(pool.filter((x) => x !== a && (x[0] === x[0].toUpperCase()) === (a[0] === a[0].toUpperCase()))).slice(0, 3);
    const msg = h('p', { class: 'msg', 'aria-live': 'polite' });
    const btns = shuffle([a, ...wrong]).map((o) => h('button', { class: 'opt', onclick: () => {
      btns.forEach((b) => { b.disabled = true; if (b.textContent === a) b.classList.add('ok'); });
      const good = o === a; if (!good) btns.find((b) => b.textContent === o).classList.add('bad');
      msg.className = 'msg ' + (good ? 'ok' : 'bad'); msg.textContent = sz ? `${s}（${sz}）` : s; done(good, w[0]);
    } }, o));
    box.append(h('p', { class: 'de' }, s.slice(0, at) + '_____' + s.slice(at + a.length)), h('p', {}, `提示：${zh}`), h('div', { class: 'opts' }, btns), msg);
  },
};
