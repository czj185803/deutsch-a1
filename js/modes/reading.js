import { h, shuffle } from '../ui.js';
import { UNITS } from '../data.js';
import { READS } from '../data/reads.js';
// 每個單元對應一篇短文（單元多於短文時循環使用），三題都考文意理解
export default {
  id: 'reading', name: '閱讀理解', icon: '📖', ic: 'news',
  build: (u) => { const r = READS[UNITS.indexOf(u) % READS.length]; return shuffle(r.q).map((q) => ({ text: r.t, q })); },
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
