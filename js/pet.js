import { h, bar } from './ui.js';
import { icon } from './icons.js';
import { state, save } from './storage.js';
import { UNITS } from './data.js';
// 動物 = 完成單元解鎖；形態 = 完成單元總數；答題 = 替目前夥伴增加好感度
const TIERS = [[0, '幼年', 't0'], [3, '少年', 't1'], [8, '成年', 't2'], [16, '進化', 't3'], [28, '傳說', 't4']];
const stars = (n) => h('span', { class: 'stars', 'aria-label': `形態等級 ${n}` }, Array.from({ length: n }, () => icon('star')));
const MOODS = ['陌生', '熟悉', '親近', '摯友', '最愛'], FAV = 100;
export const doneCount = () => UNITS.filter((u) => state.units[u.id]).length;
const tier = () => TIERS.filter((t) => doneCount() >= t[0]).pop();
const current = () => UNITS.find((u) => u.id === state.pet && state.units[u.id]);
export function petCard() {
  const u = current(), t = tier(), n = TIERS.indexOf(t), fav = u ? state.fav[u.id] || 0 : 0, lv = Math.min(4, Math.floor(fav / FAV));
  return h('section', { class: 'card pet' },
    u ? h('div', { class: 'big ' + t[2], 'aria-hidden': 'true' }, u.pet) : h('div', { class: 'big egg', 'aria-hidden': 'true' }, icon('egg')),
    h('div', { class: 'info' }, h('div', {}, h('b', {}, u ? `${t[1]}形態` : '神祕蛋'), n ? stars(n) : null),
      h('div', {}, u ? [`好感度：${MOODS[lv]}　`, icon('heart'), ` ${fav}`] : '完成第一個單元就會孵化！'),
      h('small', {}, `連續學習 ${state.streak} 天 ｜ 已完成 ${doneCount()} 個單元`),
      u ? bar(lv >= 4 ? 100 : (fav % FAV) / FAV * 100) : null));
}
export function petPicker(rerender) {
  const next = TIERS.find((t) => doneCount() < t[0]);
  return h('section', {}, h('h2', {}, '我的夥伴'),
    h('p', {}, next ? `再完成 ${next[0] - doneCount()} 個單元，夥伴會成長為「${next[1]}」形態。` : '夥伴已成長到最終形態！'),
    h('div', { class: 'coll' }, UNITS.map((u) => state.units[u.id]
      ? h('button', { class: 'chip' + (state.pet === u.id ? ' cur' : ''), title: u.name, 'aria-label': `選擇 ${u.name} 的夥伴`, onclick: () => { state.pet = u.id; save(); rerender(); } }, u.pet)
      : h('span', { class: 'off', title: `完成「${u.name}」解鎖` }, icon('lock')))));
}
