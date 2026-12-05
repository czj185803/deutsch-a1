// 共用 UI 工具：一律用 textContent/createTextNode，避免 XSS
export const $ = (s, r = document) => r.querySelector(s);
export function h(tag, props = {}, ...kids) {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(props)) {
    if (k === 'class') e.className = v;
    else if (k.startsWith('on')) e.addEventListener(k.slice(2), v);
    else e.setAttribute(k, v);
  }
  for (const k of kids.flat()) if (k != null) e.append(k.nodeType ? k : document.createTextNode(String(k)));
  return e;
}
export function bar(pct) {
  const i = h('i'); i.style.width = Math.max(0, Math.min(100, pct)) + '%';
  return h('div', { class: 'bar' }, i);
}
export const shuffle = (a) => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
export const norm = (s) => s.trim().toLowerCase().replace(/\s+/g, ' ');
// 明確挑選德語語音；沒有德語語音時才會變成英文口音
let voice = null;
const pick = () => { const v = speechSynthesis.getVoices(); voice = v.find((x) => /^de[-_]DE/i.test(x.lang)) || v.find((x) => /^de/i.test(x.lang)) || null; };
if ('speechSynthesis' in window) { pick(); speechSynthesis.addEventListener('voiceschanged', pick); }
export function speak(t) { // 回傳 false 代表這台裝置沒有德語語音
  if (!('speechSynthesis' in window)) return false;
  if (!voice) pick();
  const u = new SpeechSynthesisUtterance(t); u.lang = 'de-DE'; u.rate = 0.85; if (voice) u.voice = voice;
  speechSynthesis.cancel(); speechSynthesis.speak(u); return !!voice;
}
