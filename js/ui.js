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
export function speak(t) {
  if (!('speechSynthesis' in window)) return;
  const u = new SpeechSynthesisUtterance(t); u.lang = 'de-DE';
  speechSynthesis.cancel(); speechSynthesis.speak(u);
}
