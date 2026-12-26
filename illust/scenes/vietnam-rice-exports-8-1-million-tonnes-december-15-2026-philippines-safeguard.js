module.exports = (L, a) => { const { C } = L;
const sack = (x, y) => L.g(x, y, 1, `<path d="M-38 0 C-48 -30 -44 -66 -28 -78 H28 C44 -66 48 -30 38 0 Z" fill="#EADBB5"/><path d="M-28 -78 L-18 -94 H18 L28 -78 Z" fill="#D3BE8C"/><ellipse cx="0" cy="-36" rx="15" ry="19" fill="${C.green}"/>`);
return {
  sun: [1080, 120, 50],
  body: L.sea(430, [[620, 600, 70], [860, 590, 80], [1080, 560, 60]]) + `<path d="M0 420 H520 V630 H0 Z" fill="#C2A77E"/>`
    + sack(100, 570) + sack(190, 570) + sack(280, 570) + sack(145, 480) + sack(235, 480) + L.crane(440, 470, 1.2)
    + L.cship(800, 510, 1.05, 1) + L.tag(960, 300, 0.7, -8),
}; };
