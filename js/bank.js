import { h } from './ui.js';
import { icon } from './icons.js';
import { UNITS } from './data.js';
import * as S from './storage.js';
// 單字庫：記錄答錯的單字與次數；可排序，匯出 CSV（Excel/Google 試算表）或列印成 PDF
const info = new Map();
UNITS.forEach((u, ui) => u.words.forEach((w) => { if (!info.has(w[0])) info.set(w[0], { zh: w[1], unit: `${u.icon} ${u.name}`, ui }); }));
const bare = (s) => s.replace(/^(der|die|das) /, '');
const SORTS = { miss: ['錯誤次數', (a, b) => a.n - b.n], word: ['單字字母', (a, b) => bare(a.de).localeCompare(bare(b.de), 'de')],
  zh: ['詞意', (a, b) => a.zh.localeCompare(b.zh, 'zh-Hant')], unit: ['單元', (a, b) => a.ui - b.ui] };
let key = 'miss', dir = -1;
const rows = () => Object.entries(S.state.miss).filter(([, n]) => n > 0).map(([de, n]) => ({ de, n, ...(info.get(de) || { zh: '', unit: '', ui: 999 }) }));
const cell = (v) => { let s = String(v); if (/^[=+\-@]/.test(s)) s = "'" + s; return '"' + s.replace(/"/g, '""') + '"'; };
function csv(data) {
  const text = '\uFEFF' + ['單字,詞意,單元,錯誤次數', ...data.map((r) => [r.de, r.zh, r.unit, r.n].map(cell).join(','))].join('\r\n');
  const url = URL.createObjectURL(new Blob([text], { type: 'text/csv;charset=utf-8' }));
  const a = document.createElement('a'); a.href = url; a.download = '單字庫.csv'; a.click(); setTimeout(() => URL.revokeObjectURL(url), 1000);
}
export function bankView(app) {
  const data = rows().sort((a, b) => SORTS[key][1](a, b) * dir || a.de.localeCompare(b.de));
  const sel = h('select', { 'aria-label': '排序依據' }, Object.entries(SORTS).map(([k, [t]]) => h('option', k === key ? { value: k, selected: '' } : { value: k }, t)));
  sel.addEventListener('change', () => { key = sel.value; dir = key === 'miss' ? -1 : 1; bankView(app); });
  const total = data.reduce((s, r) => s + r.n, 0);
  app.replaceChildren(h('h2', {}, '📚 單字庫（答錯的單字）'),
    h('p', {}, `共 ${data.length} 個單字、累計答錯 ${total} 次。在拼字、克漏字、造句答錯的單字會自動加入。`),
    h('div', { class: 'row noprint' }, sel, h('button', { class: 'btn alt', onclick: () => { dir = -dir; bankView(app); } }, dir > 0 ? '排序：小→大 ↑' : '排序：大→小 ↓'),
      h('button', { class: 'btn', onclick: () => csv(data) }, icon('download'), ' 匯出試算表（CSV）'), h('button', { class: 'btn', onclick: () => window.print() }, icon('printer'), ' 匯出 PDF')),
    data.length ? h('div', { class: 'scroll' }, h('table', { class: 'tbl' },
      h('thead', {}, h('tr', {}, ['單字', '詞意', '單元', '錯誤次數'].map((t) => h('th', {}, t)))),
      h('tbody', {}, data.map((r) => h('tr', {}, h('td', {}, r.de), h('td', {}, r.zh), h('td', {}, r.unit), h('td', {}, r.n)))))) : h('p', {}, '目前還沒有答錯的單字，繼續加油！'));
}
