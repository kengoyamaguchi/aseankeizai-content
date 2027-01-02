module.exports = (L, a) => ({
  sun: [1100, 120, 44], body: L.skyline('my', 1060, 540, 0.9, '#C5D0C0') + L.floor(540) + L.doc(230, 500, 1.3, -4, 6, [2]) + L.stamp(330, 420, 0.95) + L.rack(560, 540, 1.1) + L.person(740, 540, 1, L.C.navy) + L.person(820, 540, 1, L.C.teal),
});
