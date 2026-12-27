module.exports = (L, a) => { const { C } = L; return {
  sun: [1080, 120, 50],
  body: L.skyline('my', 180, 480, 0.85, '#C5D0C0') + L.ground(480, '#B9C79A')
    + L.house(380, 560, 1.05, true) + L.house(540, 560, 1.05, false) + L.house(700, 560, 1.05, false) + L.house(860, 560, 1.05, false)
    + L.person(1000, 565, 1.05, C.navy) + L.coins(1090, 565, 6, 1),
}; };
