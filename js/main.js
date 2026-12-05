import { $, h, bar } from './ui.js';
import { UNITS } from './data.js';
import * as S from './storage.js';
import { petCard, petPicker } from './pet.js';
import { bankView } from './bank.js';
import { icon } from './icons.js';
import { user, push } from './sync.js';
import { runRound } from './quiz.js';
import modes from './modes/index.js';
import { cloudPanel } from './cloud-ui.js';

const app = $('#app');
const pct = (u) => u.words.filter((w) => (S.state.words[w[0]] || 0) >= 3).length / u.words.length * 100;
const MN = Object.fromEntries(modes.map((m) => [m.id, m.name]));

function view(name) {
  document.querySelectorAll('.tab').forEach((b) => b.setAttribute('aria-current', String(b.dataset.view === name)));
  ({ home, pet: petView, data: dataView, bank: () => bankView(app) })[name]();
}
function home() {
  app.replaceChildren(petCard(), h('h2', {}, '選擇單元'),
    h('div', { class: 'grid' }, UNITS.map((u) => h('button', { class: 'card', onclick: () => unitMenu(u) },
      h('span', { class: 'ico' }, icon(u.ic)), h('b', {}, `${u.name} ${S.state.units[u.id] ? u.pet : ''}`), h('small', {}, u.zh), bar(pct(u))))));
}
function unitMenu(u) {
  app.replaceChildren(h('button', { class: 'link', onclick: home }, '← 返回'), h('h2', {}, icon(u.ic), ` ${u.name}（${u.zh}）`),
    h('p', {}, '單字答對 3 次即學會；全部學會就能解鎖新寵物！'),
    h('div', { class: 'grid' }, modes.map((m) => h('button', { class: 'card', onclick: () => runRound(app, m, u, () => unitMenu(u)) }, h('span', { class: 'ico' }, icon(m.ic)), h('b', {}, m.name)))),
    h('h2', {}, '單字表'), h('ul', {}, u.words.map((w) => h('li', {}, `${w[0]} — ${w[1]}　${Math.min(3, S.state.words[w[0]] || 0)}/3`))));
}
function petView() { app.replaceChildren(petCard(), petPicker(petView), h('p', {}, '每答對一題，就會替目前的夥伴增加 10 點好感度；完成單元可解鎖新動物，完成的單元越多，夥伴的形態越進化。')); }
function dataView() {
  const file = h('input', { type: 'file', accept: 'application/json', hidden: '' });
  file.addEventListener('change', async () => { try { await S.importFile(file.files[0]); view('home'); } catch { alert('匯入失敗：檔案格式不正確'); } });
  app.replaceChildren(h('h2', {}, '學習紀錄'),
    h('p', {}, '紀錄存在這台裝置的瀏覽器中。換裝置或要備份到 GitHub，請先匯出 JSON。'),
    h('div', { class: 'row' }, h('button', { class: 'btn', onclick: S.exportJSON }, '匯出紀錄'), h('button', { class: 'btn alt', onclick: () => file.click() }, '匯入紀錄'),
      h('button', { class: 'btn alt', onclick: async () => {
        if (!confirm(user() ? '確定要清除所有紀錄？雲端的紀錄也會一起清除，其他裝置同步後也會被清空。' : '確定要清除這台裝置的所有紀錄？')) return;
        S.reset();
        if (user()) { try { await push(); } catch { alert('本機已清除，但雲端清除失敗。請稍後按「立即同步」再試一次。'); } }
        view('data');
      } }, '清除'), file),
    cloudPanel(() => view('data')),
    h('h2', {}, '最近練習'),
    h('ul', { class: 'log' }, [...S.state.log].reverse().map((e) => h('li', {}, `${e.d}　${e.u}　${MN[e.m] || e.m}　${e.s}/${e.n}`))));
  if (!S.state.log.length) app.append(h('p', {}, '還沒有紀錄，先去玩一個單元吧！'));
}
$('nav').append(h('button', { class: 'tab', 'data-view': 'bank' }, '單字庫'));
const TI = { home: 'grid', pet: 'heart', data: 'journal', bank: 'book' };
document.querySelectorAll('.tab').forEach((b) => b.replaceChildren(icon(TI[b.dataset.view]), h('span', {}, b.textContent)));
document.querySelectorAll('.tab').forEach((b) => b.addEventListener('click', () => view(b.dataset.view)));
view('home');
