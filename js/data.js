import { THEMED } from './data/themed.js';
import { ALPHA } from './data/alphabet.js';
// 前 5 個為主題單元（含手寫短文），其後為依字母順序自動產生的完整字表單元
const IC = { u1: 'people', u2: 'cup', u3: 'house', u4: 'train', u5: 'bag' };
export const UNITS = [...THEMED, ...ALPHA].map((u) => ({ ...u, ic: IC[u.id] || 'type' }));
