import { h, shuffle } from '../ui.js';
export default {
  id: 'sentence', name: '造句', icon: '🧱', ic: 'blocks',
  build: (u) => shuffle(u.words.filter((w) => w[3])),
  render(box, w, done) {
    const [, , , s, sz] = w, toks = shuffle(s.split(' ').map((t, i) => ({ t, i })));
    let picked = [], locked = false;
    const slot = h('div', { class: 'slot', 'aria-label': '你的句子' }), pool = h('div', { class: 'row' }), msg = h('p', { class: 'msg', 'aria-live': 'polite' });
    const paint = () => {
      slot.replaceChildren(...picked.map((k) => h('button', { class: 'chip', onclick: () => { if (!locked) { picked = picked.filter((x) => x !== k); paint(); } } }, k.t)));
      pool.replaceChildren(...toks.filter((k) => !picked.includes(k)).map((k) => h('button', { class: 'chip', onclick: () => { if (!locked) { picked.push(k); paint(); } } }, k.t)));
    };
    const check = () => {
      locked = true; const good = picked.map((k) => k.t).join(' ') === s;
      msg.className = 'msg ' + (good ? 'ok' : 'bad'); msg.textContent = good ? '正確！' : `正確句子：${s}`; done(good, w[0]);
    };
    box.append(h('p', {}, '把單字排成正確的句子：'), h('p', { class: 'de' }, sz || `請用「${w[0]}」排出句子（${w[1] || '聽發音'}）`), slot, pool,
      h('div', { class: 'row' }, h('button', { class: 'btn', onclick: () => !locked && picked.length === toks.length && check() }, '檢查'),
        h('button', { class: 'btn alt', onclick: () => { if (!locked) { picked = []; paint(); } } }, '重來')), msg);
    paint();
  },
};
