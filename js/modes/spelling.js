import { h, shuffle, norm, speak } from '../ui.js';
export default {
  id: 'spelling', name: '拼字', icon: '✍️',
  build: (u) => shuffle(u.words),
  render(box, w, done) {
    const inp = h('input', { type: 'text', autocomplete: 'off', autocapitalize: 'off', spellcheck: 'false', 'aria-label': '輸入德文', maxlength: '40' });
    const msg = h('p', { class: 'msg', 'aria-live': 'polite' });
    const check = () => {
      const good = norm(inp.value) === norm(w[0]);
      msg.className = 'msg ' + (good ? 'ok' : 'bad'); msg.textContent = good ? '正確！' : `正確答案：${w[0]}`;
      inp.disabled = true; done(good, w[0]);
    };
    inp.addEventListener('keydown', (e) => { if (e.key === 'Enter' && !inp.disabled) check(); });
    const keys = ['ä', 'ö', 'ü', 'ß'].map((c) => h('button', { class: 'chip', type: 'button', onclick: () => { inp.value += c; inp.focus(); } }, c));
    box.append(h('p', {}, '請拼出這個單字（含冠詞 der/die/das）：'), h('p', { class: 'de' }, w[1] || '（請聽發音）'),
      h('div', { class: 'row' }, h('button', { class: 'chip', onclick: () => speak(w[0]) }, '🔊 聽發音'), keys), inp,
      h('div', { class: 'row' }, h('button', { class: 'btn', onclick: () => !inp.disabled && check() }, '送出')), msg);
    inp.focus();
  },
};
