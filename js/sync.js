// 雲端同步：直接用 fetch 呼叫 Supabase REST（不載入第三方程式碼）
import { SUPABASE_URL as U, SUPABASE_KEY as K } from './config.js';
import * as S from './storage.js';
const SK = 'deutschlern.sess';
export const configured = () => /^https:\/\/[a-z0-9-]+\.supabase\.co$/.test(U) && /^(sb_publishable_|eyJ)[\w.\-]+$/.test(K);
function load() {
  try { const o = JSON.parse(localStorage.getItem(SK));
    if (o && ['at', 'rt', 'uid', 'email'].every((k) => typeof o[k] === 'string') && Number.isFinite(o.exp)) return o; } catch { /* 無登入 */ }
  return null;
}
let sess = load();
const clear = () => { sess = null; localStorage.removeItem(SK); };
const keep = (r) => {
  sess = { at: r.access_token, rt: r.refresh_token, uid: r.user.id, email: String(r.user.email || ''), exp: Date.now() / 1000 + (r.expires_in | 0) };
  localStorage.setItem(SK, JSON.stringify(sess));
};
export const user = () => (sess ? sess.email : null);
async function call(path, { method = 'GET', body, auth = true, extra = {} } = {}) {
  const headers = { apikey: K, 'Content-Type': 'application/json', ...extra };
  if (auth && sess) headers.Authorization = 'Bearer ' + sess.at;
  const r = await fetch(U + path, { method, headers, body: body ? JSON.stringify(body) : undefined });
  const t = await r.text(); let j = null; try { j = t ? JSON.parse(t) : null; } catch { /* 非 JSON */ }
  if (!r.ok) throw new Error((j && (j.msg || j.error_description || j.message)) || 'HTTP ' + r.status);
  return j;
}
export async function signUp(email, password) { // 回傳 false 代表需要先去信箱驗證
  const r = await call('/auth/v1/signup', { method: 'POST', auth: false, body: { email, password } });
  if (r && r.access_token && r.user) { keep(r); return true; } return false;
}
export async function signIn(email, password) { keep(await call('/auth/v1/token?grant_type=password', { method: 'POST', auth: false, body: { email, password } })); }
export async function signOut() { try { await call('/auth/v1/logout', { method: 'POST' }); } catch { /* 忽略 */ } clear(); }
async function fresh() {
  if (!sess) throw new Error('尚未登入');
  if (sess.exp - 60 < Date.now() / 1000) {
    try { keep(await call('/auth/v1/token?grant_type=refresh_token', { method: 'POST', auth: false, body: { refresh_token: sess.rt } })); }
    catch { clear(); throw new Error('登入已過期，請重新登入'); }
  }
}
export async function push() { // 只上傳（用於清除後覆蓋雲端）
  await fresh();
  await call('/rest/v1/progress?on_conflict=user_id', { method: 'POST', extra: { Prefer: 'resolution=merge-duplicates,return=minimal' },
    body: { user_id: sess.uid, data: S.state, updated_at: new Date().toISOString() } });
}
export async function sync() { // 先下載合併，再上傳
  await fresh();
  const rows = await call('/rest/v1/progress?select=data');
  if (rows && rows[0]) S.applyRemote(rows[0].data);
  await push();
}
export const autoSync = () => { if (sess && configured()) sync().catch(() => {}); };
