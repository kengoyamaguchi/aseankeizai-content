module.exports = (L, a) => { const { C } = L; return {
  sun: [1090, 120, 46],
  body: L.sea(400, [[80, 570, 90], [330, 600, 110]]) + '<path d="M600 500 H1200 V630 H540 Z" fill="#C9B68A"/>'
    + L.cship(290, 480, 1, -1)
    + L.coins(690, 500, 4, 1.3) + L.arrow(795, 420, 0.7, 'right', C.red) + L.coins(900, 500, 8, 1.3)
    + L.bank(1060, 500, 0.75),
}; };
