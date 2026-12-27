module.exports = (L, a) => { const { C } = L;
const chair = (x, c) => `<rect x="${x}" y="370" width="74" height="96" rx="14" fill="${c}"/><rect x="${x - 8}" y="450" width="90" height="26" rx="8" fill="${c}"/><path d="M${x + 6} 476 V530 M${x + 68} 476 V530" stroke="#5B4632" stroke-width="9"/>`;
return {
  body: L.skyline('my', 900, 530, 1, '#CBD5E1') + L.floor(530)
    + chair(150, C.navy) + chair(290, C.navy) + chair(430, C.gold)
    + L.route([[690, 400], [620, 300], [500, 350]], C.red, true)
    + L.person(690, 550, 1.4, C.red)
    + L.g(850, 530, 1, '<rect x="-65" y="-120" width="130" height="120" rx="6" fill="#F3EBDD" stroke="#1F3A5F" stroke-width="6"/><rect x="-34" y="-108" width="68" height="10" rx="4" fill="#1F3A5F"/><rect x="-24" y="-165" width="48" height="62" fill="#FFFFFF" stroke="#8A97A8" stroke-width="3"/><path d="M-12 -138 L-3 -127 L14 -150" fill="none" stroke="#C8402F" stroke-width="6"/>')
    + L.flag('my', 1090, 320, 0.95, 221),
}; };
