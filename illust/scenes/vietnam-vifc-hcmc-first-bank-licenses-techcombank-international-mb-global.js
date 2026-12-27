module.exports = (L, a) => { const { C } = L; return {
  sun: [1080, 120, 46],
  body: L.skyline('vn', 860, 520, 1, '#CBD5E1') + L.ground(520)
    + L.bank(230, 520, 1.1) + L.bank(580, 520, 1.1)
    + L.doc(835, 420, 0.8, 0, 4, [0]) + L.stamp(885, 420, 0.9)
    + L.coins(975, 520, 6, 1.1) + L.coins(1075, 520, 6, 1.2),
}; };
