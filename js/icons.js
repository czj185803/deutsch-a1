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
  people: 'M5.5 7a2.2 2.2 0 1 0 0-4.4 2.2 2.2 0 0 0 0 4.4zM1.8 13c0-2.2 1.7-3.8 3.7-3.8s3.7 1.6 3.7 3.8zM11 6.5a1.8 1.8 0 1 0 0-3.6M11.5 9.4c1.6.2 2.7 1.5 2.7 3.6h-2.8',
  cup: 'M3 5.5h8v4a3.5 3.5 0 0 1-3.5 3.5h-1A3.5 3.5 0 0 1 3 9.5zM11 6.5h1.2a1.8 1.8 0 0 1 0 3.6H11M5.5 2.5V4M8 2.5V4',
  house: 'M2 7.5 8 2.5l6 5M3.5 6.5v7h9v-7M6.5 13.5v-4h3v4',
  train: 'M4 2.5h8A1.5 1.5 0 0 1 13.5 4v6a2 2 0 0 1-2 2h-7a2 2 0 0 1-2-2V4A1.5 1.5 0 0 1 4 2.5zM2.5 7.5h11M5 12.5 3.8 14.5M11 12.5l1.2 2M5.5 10h.01M10.5 10h.01',
  bag: 'M3 5.5h10l-.8 8H3.8zM5.5 5.5v-1a2.5 2.5 0 0 1 5 0v1',
  type: 'M2 13l4-10 4 10M3.5 9.5h5M12.5 13V7.5M12.5 5.5v.01',
  lock: 'M4 7.5h8v6H4zM5.5 7.5v-2a2.5 2.5 0 0 1 5 0v2M8 10v1.5',
  star: 'M8 2l1.8 3.7 4 .6-2.9 2.8.7 4L8 11.2l-3.6 1.9.7-4L2.2 6.3l4-.6z',
  egg: 'M8 2c2.6 0 4.6 3.8 4.6 7a4.6 4.6 0 0 1-9.2 0C3.4 5.8 5.4 2 8 2zM4.2 9.2 6 7.9l2 1.3 2-1.3 1.8 1.3',
  trophy: 'M5 2.5h6v4a3 3 0 0 1-6 0zM5 4H2.5v1A2.5 2.5 0 0 0 5 7.5M11 4h2.5v1A2.5 2.5 0 0 1 11 7.5M8 9.5v2.5M5.5 13.5h5',
  checkcircle: 'M8 14A6 6 0 1 0 8 2a6 6 0 0 0 0 12zM5.3 8.2l2 2 3.5-4',
  printer: 'M4.5 6V2.5h7V6M4.5 11.5h-2V6h11v5.5h-2M4.5 9.5h7v4h-7z',
};
export function icon(name) {
  const s = document.createElementNS(NS, 'svg'), p = document.createElementNS(NS, 'path');
  for (const [k, v] of Object.entries({ viewBox: '0 0 16 16', fill: 'none', stroke: 'currentColor', 'stroke-width': '1.4', 'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'aria-hidden': 'true', class: 'ic' })) s.setAttribute(k, v);
  p.setAttribute('d', D[name] || D.grid); s.append(p); return s;
}
