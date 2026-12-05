import { h } from './ui.js';
import { icon } from './icons.js';
import * as C from './sync.js';
let note = ''; // 登入成功但同步失敗時的提示
const trySync = () => C.sync().then(() => { note = ''; }, (e) => { note = '已登入，但同步失敗：' + String(e.message || e).slice(0, 100); });
export function cloudPanel(rerender) {
  const box = h('section', { class: 'card' }, h('h2', {}, icon('cloud'), ' 雲端同步'));
  const msg = h('p', { class: 'msg', 'aria-live': 'polite' });
  const say = (t, ok) => { msg.className = 'msg ' + (ok ? 'ok' : 'bad'); msg.textContent = t; };
  const run = async (f, okText, re) => { try { await f(); say(okText, true); if (re) rerender(); } catch (e) { say(String(e.message || e).slice(0, 120), false); } };
  if (!C.configured()) return box.appendChild(h('p', {}, '尚未設定雲端，請先編輯 js/config.js。')) && box;
  if (C.user()) {
    box.append(h('p', {}, '已登入：' + C.user()), note ? h('p', { class: 'msg bad' }, note) : null, h('div', { class: 'row' },
      h('button', { class: 'btn', onclick: () => run(C.sync, '同步完成', false) }, '立即同步'),
      h('button', { class: 'btn alt', onclick: () => run(C.signOut, '已登出', true) }, '登出')), msg);
    return box;
  }
  const em = h('input', { type: 'text', autocomplete: 'email', inputmode: 'email', 'aria-label': 'Email', placeholder: 'Email', maxlength: '80' });
  const pw = h('input', { type: 'password', autocomplete: 'current-password', 'aria-label': '密碼', placeholder: '密碼（至少 8 碼）', maxlength: '72' });
  const ok = () => em.value.trim() && pw.value.length >= 8;
  box.append(h('p', {}, '登入後，每次練習完會自動同步，換裝置也能接續進度。'), em, h('div', { class: 'row' }, pw),
    h('div', { class: 'row' },
      h('button', { class: 'btn', onclick: () => ok() ? run(async () => { await C.signIn(em.value.trim(), pw.value); await trySync(); }, '登入並同步完成', true) : say('請輸入 Email 與至少 8 碼密碼', false) }, '登入'),
      h('button', { class: 'btn alt', onclick: () => ok() ? run(async () => { const d = await C.signUp(em.value.trim(), pw.value); if (!d) throw new Error('已寄出驗證信，請到信箱點連結後再回來登入'); await trySync(); }, '註冊成功', true) : say('請輸入 Email 與至少 8 碼密碼', false) }, '註冊')), msg);
  return box;
}
