// 進度儲存：localStorage（瀏覽器端）＋ JSON 匯出/匯入（可自行放進 GitHub 備份）
const KEY = 'deutschlern.v1';
const def = () => ({ v: 1, xp: 0, words: {}, miss: {}, fav: {}, pet: '', epoch: 0, units: {}, streak: 0, last: '', log: [] });
const today = () => new Date().toISOString().slice(0, 10);

// 任何來源的資料（localStorage / 匯入檔）都先「淨化」再使用
function sane(o) {
  const d = def();
  if (!o || typeof o !== 'object') return d;
  d.xp = Number.isFinite(o.xp) ? Math.min(Math.max(o.xp | 0, 0), 1e6) : 0;
  for (const [k, v] of Object.entries(o.words || {}))
    if (/^[\p{L}\d .\-]{1,40}$/u.test(k) && Number.isInteger(v)) d.words[k] = Math.min(Math.max(v, 0), 99);
  for (const [k, v] of Object.entries(o.miss || {}))
    if (/^[\p{L}\d .\-]{1,40}$/u.test(k) && Number.isInteger(v)) d.miss[k] = Math.min(Math.max(v, 0), 999);
  for (const [k, v] of Object.entries(o.fav || {})) if (/^u\d{1,2}$/.test(k) && Number.isInteger(v)) d.fav[k] = Math.min(Math.max(v, 0), 99999);
  d.pet = /^u\d{1,2}$/.test(o.pet) ? o.pet : '';
  d.epoch = Number.isFinite(o.epoch) && o.epoch > 0 ? Math.min(Math.floor(o.epoch), 4e12) : 0;
  for (const k of Object.keys(o.units || {})) if (/^u\d{1,2}$/.test(k)) d.units[k] = 1;
  d.streak = Number.isInteger(o.streak) ? Math.min(Math.max(o.streak, 0), 9999) : 0;
  d.last = /^\d{4}-\d\d-\d\d$/.test(o.last) ? o.last : '';
  if (Array.isArray(o.log)) for (const e of o.log.slice(-60))
    if (e && /^\d{4}-\d\d-\d\d$/.test(e.d) && /^[a-z]{1,12}$/.test(e.m) && /^u\d{1,2}$/.test(e.u) && Number.isInteger(e.s) && Number.isInteger(e.n))
      d.log.push({ d: e.d, m: e.m, u: e.u, s: e.s, n: e.n });
  return d;
}
function load() { try { return sane(JSON.parse(localStorage.getItem(KEY))); } catch { return def(); } }
export let state = load();
export function save() { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch { /* 隱私模式等：忽略 */ } }
export function touchStreak() {
  const t = today(); if (state.last === t) return;
  const y = new Date(Date.now() - 864e5).toISOString().slice(0, 10);
  state.streak = state.last === y ? state.streak + 1 : 1; state.last = t;
}
export function addLog(m, u, s, n) { state.log.push({ d: today(), m, u, s, n }); state.log = state.log.slice(-60); touchStreak(); save(); }
export function exportJSON() {
  const url = URL.createObjectURL(new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' }));
  const a = document.createElement('a'); a.href = url; a.download = 'deutsch-progress.json'; a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
export async function importFile(file) {
  if (!file || file.size > 100000) throw new Error('檔案過大或不存在');
  state = sane(JSON.parse(await file.text())); save();
}
export function applyRemote(r) { // 合併雲端資料：進度只增不減，所以取較大值／聯集
  const o = sane(r), s = state;
  if (o.epoch > s.epoch) { state = o; save(); return; } // 雲端有較新的「清除」：採用雲端
  if (o.epoch < s.epoch) return;                          // 本機的清除較新：忽略雲端舊資料
  s.xp = Math.max(s.xp, o.xp);
  for (const [k, v] of Object.entries(o.words)) s.words[k] = Math.max(s.words[k] || 0, v);
  Object.assign(s.units, o.units);
  if (o.last > s.last) { s.last = o.last; s.streak = o.streak; } else if (o.last === s.last) s.streak = Math.max(s.streak, o.streak);
  const seen = new Set();
  s.log = [...s.log, ...o.log].filter((e) => { const k = JSON.stringify(e); return seen.has(k) ? false : seen.add(k); })
    .sort((a, b) => (a.d < b.d ? -1 : a.d > b.d ? 1 : 0)).slice(-60);
  for (const [k, v] of Object.entries(o.miss)) s.miss[k] = Math.max(s.miss[k] || 0, v);
  for (const [k, v] of Object.entries(o.fav)) s.fav[k] = Math.max(s.fav[k] || 0, v);
  if (!s.pet) s.pet = o.pet;
  save();
}
export function award(k) { // 答對：好感度加在目前的夥伴身上
  state.xp += 10; if (k) state.words[k] = Math.min(99, (state.words[k] || 0) + 1);
  if (state.pet) state.fav[state.pet] = Math.min(99999, (state.fav[state.pet] || 0) + 10);
}
export function missWord(k) { state.miss[k] = Math.min(999, (state.miss[k] || 0) + 1); }
export function reset() { state = def(); state.epoch = Date.now(); save(); }
