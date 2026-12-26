module.exports = (L, a) => { const { C } = L; return {
  sun: [1080, 120, 50],
  body: L.sea(440, [[560, 600, 70], [760, 585, 60], [1020, 600, 80]]) + `<path d="M0 420 H420 V500 H0 Z" fill="#C2A77E"/>`
    + L.skyline('th', 130, 420, 0.75, '#C9B68A') + L.crane(350, 420, 1.1)
    + L.cship(700, 510, 1.05, 1) + L.arrow(950, 280, 0.8, 'right', C.gold) + L.doc(640, 300, 0.75, -6, 5) + L.stamp(715, 300, 0.8),
}; };
