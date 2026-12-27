module.exports = (L, a) => { const { C } = L;
const truck = (x, y, c) => `<g transform="translate(${x},${y})"><rect x="0" y="-92" width="170" height="78" fill="${c}"/><path d="M176 -66 H214 L236 -36 V-14 H176 Z" fill="#F7F4EE"/><rect x="0" y="-16" width="236" height="8" fill="#3A4656"/><circle cx="40" cy="-4" r="16" fill="#14253D"/><circle cx="130" cy="-4" r="16" fill="#14253D"/><circle cx="205" cy="-4" r="16" fill="#14253D"/></g>`;
return {
  sun: [1090, 110, 46],
  body: L.clouds([[620, 130, 0.8]])
    + '<path d="M0 440 V330 Q50 210 110 330 Q160 180 230 320 Q290 230 340 340 Q390 260 440 380 Q455 420 470 440 Z" fill="#9DB3A6"/><path d="M740 440 Q770 400 780 360 Q825 240 880 340 Q940 190 1010 320 Q1070 230 1120 330 Q1160 280 1200 330 V440 Z" fill="#9DB3A6"/>'
    + L.ground(440) + '<path d="M0 490 H1200 V600 H0 Z" fill="#5B6675"/><path d="M0 600 H1200" stroke="#D9DEE5" stroke-width="6"/>'
    + '<path d="M480 490 V250 H512 V490 Z M728 490 V250 H760 V490 Z" fill="#8D97A8"/><path d="M450 226 H790 V268 H450 Z" fill="#1F3A5F"/>'
    + L.signal(620, 200, 30, C.teal)
    + truck(130, 580, C.red) + truck(500, 580, C.gold) + truck(870, 580, C.teal)
    + L.flag('vn', 350, 340, 0.9, 167) + L.flag('cn', 850, 340, 0.9, 167),
}; };
