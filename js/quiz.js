import { h, bar } from './ui.js';
import * as S from './storage.js';
import { autoSync } from './sync.js';
import { icon } from './icons.js';
// 通用題組流程：逐題進行 → 計分（答錯的單字進單字庫）→ 單元完成獎勵
const MASTER = 3; // 單字答對 3 次視為學會
export const isMastered = (u) => u.words.every((w) => (S.state.words[w[0]] || 0) >= MASTER);
export function runRound(root, mode, unit, exit) {
  const items = mode.build(unit); let i = 0, ok = 0, total = 0;
  if (!items.length) return root.replaceChildren(h('button', { class: 'link', onclick: exit }, '← 返回'), h('p', {}, '這個單元沒有適合這種題型的題目，請換一種題型。'));
  const step = () => {
    if (i >= items.length) return end();
    const box = h('div', {}); let fin = false;
    root.replaceChildren(h('button', { class: 'link', onclick: exit }, '← 返回'),
      h('h2', {}, icon(mode.ic), ` ${mode.name}　${i + 1}/${items.length}`), bar(i / items.length * 100), box);
    mode.render(box, items[i], (a, key) => { // a：布林，或 [{ok, k}] 陣列（一題多空）
      if (fin) return; fin = true;
      for (const r of Array.isArray(a) ? a : [{ ok: a, k: key }]) { total++; if (r.ok) { ok++; S.award(r.k); } else if (r.k) S.missWord(r.k); }
      S.save();
      box.append(h('button', { class: 'btn', onclick: () => { i++; step(); } }, i + 1 < items.length ? '下一題' : '看結果'));
    });
  };
  const end = () => {
    S.addLog(mode.id, unit.id, ok, total);
    let reward = null;
    if (isMastered(unit) && !S.state.units[unit.id]) { S.state.units[unit.id] = 1; S.state.xp += 50; if (!S.state.pet) S.state.pet = unit.id; S.save(); reward = unit.pet; }
    autoSync();
    root.replaceChildren(h('div', { class: 'card pop' },
      reward ? [h('div', { class: 'big' }, reward), h('h2', {}, `單元完成！獲得新夥伴 ${reward}`), h('p', {}, '到「寵物」頁可以切換陪伴你的夥伴')] : h('div', { class: 'big' }, icon(ok === total ? 'trophy' : 'checkcircle')),
      h('p', {}, `答對 ${ok} / ${total} 題`),
      h('div', { class: 'row' }, h('button', { class: 'btn', onclick: () => runRound(root, mode, unit, exit) }, '再玩一次'), h('button', { class: 'btn alt', onclick: exit }, '回單元'))));
  };
  step();
}
