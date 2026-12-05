import { h, bar } from './ui.js';
import { state } from './storage.js';
import { UNITS } from './data.js';
const STAGES = ['🥚', '🐣', '🐥', '🐤', '🦆', '🦜', '🦅', '🐉'];
const NAMES = ['神祕蛋', '剛孵化的雛鳥', '小雞', '幼鳥', '鴨子', '鸚鵡', '老鷹', '神龍'];
const PER = 150; // 每階段所需 XP
export const level = (xp) => Math.min(STAGES.length - 1, Math.floor(xp / PER));
export function petCard() {
  const l = level(state.xp), max = l === STAGES.length - 1;
  const coll = h('div', { class: 'coll', 'aria-label': '收藏' },
    UNITS.map((u) => h('span', { class: state.units[u.id] ? '' : 'off', title: u.name }, state.units[u.id] ? u.pet : '❔')));
  return h('section', { class: 'card pet' },
    h('div', { class: 'big', 'aria-hidden': 'true' }, STAGES[l]),
    h('div', { class: 'info' },
      h('b', {}, NAMES[l]), h('div', {}, `經驗值 ${state.xp} ｜ 連續學習 ${state.streak} 天`),
      bar(max ? 100 : (state.xp % PER) / PER * 100),
      h('small', {}, max ? '已進化到最終型態！' : `再 ${PER - (state.xp % PER)} 經驗值進化`), coll));
}
