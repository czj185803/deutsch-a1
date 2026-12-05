// 線條風格圖示（16×16，風格參考 Bootstrap Icons）。用 createElementNS 建立，符合 CSP、不載入外部資源
const NS = 'http://www.w3.org/2000/svg';
const D = {
  grid: 'M2 2h5v5H2zM9 2h5v5H9zM2 9h5v5H2zM9 9h5v5H9z',
  heart: 'M8 13.5S2 10 2 6a3 3 0 0 1 6-1 3 3 0 0 1 6 1c0 4-6 7.5-6 7.5z',
  journal: 'M3.5 2h9v12h-9zM6 5.5h4M6 8h4M6 10.5h2.5',
  book: 'M2 3.5C4.5 2.5 6.5 2.7 8 4c1.5-1.3 3.5-1.5 6-.5v9c-2.5-1-4.5-.8-6 .5-1.5-1.3-3.5-1.5-6-.5zM8 4v9',
  volume: 'M2.5 6.5H5L8.5 3.5v9L5 9.5H2.5zM11 5.5c1.2 1.4 1.2 3.6 0 5M12.8 3.8c2 2.3 2 5.1 0 8.4',
  pencil: 'M10.5 2.5l3 3-8 8h-3v-3zM9 4l3 3',
  blank: 'M2 3h12v10H2zM4.5 8.5h3M9.5 8.5h2',
  blocks: 'M2 3h5v4H2zM9 3h5v4H9zM2 9h4v4H2zM8 9h6v4H8z',
  news: 'M3 2.5h8v11H3zM11 5.5h2.5V12a1.5 1.5 0 0 1-1.5 1.5H3M5 5h4M5 7.5h4M5 10h2.5',
  cloud: 'M4.5 12.5a3 3 0 0 1-.4-6 4 4 0 0 1 7.7 1 2.7 2.7 0 0 1-.3 5z',
  download: 'M8 2v8M4.5 7 8 10.5 11.5 7M2.5 13.5h11',
  printer: 'M4.5 6V2.5h7V6M4.5 11.5h-2V6h11v5.5h-2M4.5 9.5h7v4h-7z',
};
export function icon(name) {
  const s = document.createElementNS(NS, 'svg'), p = document.createElementNS(NS, 'path');
  for (const [k, v] of Object.entries({ viewBox: '0 0 16 16', fill: 'none', stroke: 'currentColor', 'stroke-width': '1.4', 'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'aria-hidden': 'true', class: 'ic' })) s.setAttribute(k, v);
  p.setAttribute('d', D[name] || D.grid); s.append(p); return s;
}
