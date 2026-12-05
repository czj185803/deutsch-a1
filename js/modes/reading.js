import { h, shuffle } from '../ui.js';
// 有手寫短文的單元用短文；其餘單元自動用 3 句例句組成短文，再問「哪一句在說某單字」
function auto(u) {
  const ws = shuffle(u.words.filter((w) => w[3] && w[1])).slice(0, 3);
  if (ws.length < 3) return [];
  const sents = ws.map((w) => w[3]), text = shuffle(sents).join(' ');
  return ws.map((w) => ({ text, q: [`哪一句話裡有「${w[1]}」（${w[0]}）的意思？`, sents, sents.indexOf(w[3])] }));
}
export default {
  id: 'reading', name: '閱讀理解', icon: '📖',
  build: (u) => (u.read ? u.read.q.map((q) => ({ text: u.read.t, q })) : auto(u)),
  render(box, it, done) {
    const [q, opts, c] = it.q, right = opts[c], msg = h('p', { class: 'msg', 'aria-live': 'polite' });
    const btns = shuffle(opts).map((o) => h('button', { class: 'opt', onclick: () => {
      btns.forEach((b) => { b.disabled = true; if (b.textContent === right) b.classList.add('ok'); });
      const good = o === right; if (!good) btns.find((b) => b.textContent === o).classList.add('bad');
      msg.className = 'msg ' + (good ? 'ok' : 'bad'); msg.textContent = good ? '正確！' : `正確答案：${right}`; done(good, null);
    } }, o));
    box.append(h('p', { class: 'passage' }, it.text), h('p', { class: 'de' }, q), h('div', { class: 'opts' }, btns), msg);
  },
};
