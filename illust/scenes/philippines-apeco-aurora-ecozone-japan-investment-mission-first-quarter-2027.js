module.exports = (L, a) => { const { C } = L; return {
  sun: [1080, 120, 56],
  body: L.hills(420) + L.sea(430, [[700, 600, 70], [900, 580, 80], [1080, 600, 60]]) + `<path d="M0 420 H560 V630 H0 Z" fill="#B9C79A"/>`
    + L.palm(80, 560, 0.95) + L.tower(210, 560, 1) + L.rack(330, 560, 0.9) + L.crane(490, 520, 1.1)
    + L.cship(840, 510, 1, 1) + L.plane(760, 220, 1.1),
}; };
