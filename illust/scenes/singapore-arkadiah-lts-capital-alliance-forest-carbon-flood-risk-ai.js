module.exports = (L, a) => { const { C } = L;
const tree = (x, y, s) => L.g(x, y, s, `<rect x="-6" y="-34" width="12" height="34" fill="#8A6B4A"/><path d="M0 -150 L42 -78 H22 L54 -30 H-54 L-22 -78 H-42 Z" fill="${C.dgreen}"/>`);
const sat = L.g(620, 170, 1, `<rect x="-24" y="-20" width="48" height="40" rx="6" fill="${C.navy}"/><rect x="-104" y="-15" width="70" height="30" fill="${C.blue}"/><rect x="34" y="-15" width="70" height="30" fill="${C.blue}"/><path d="M-34 0 H-24 M24 0 H34" stroke="${C.navy}" stroke-width="5"/><path d="M-10 24 L-150 270 H150 L10 24 Z" fill="${C.gold}" opacity="0.18"/>`);
return {
  body: L.hills(430) + L.skyline('sg', 1000, 470, 0.85, '#CBD5E1') + L.ground(470, C.green) + sat
    + tree(110, 545, 1) + tree(215, 560, 1.15) + tree(330, 545, 1) + tree(440, 565, 1.1)
    + L.rack(700, 560, 0.9) + L.rack(800, 560, 0.9) + L.flag('sg', 950, 350, 0.9, 200),
}; };
