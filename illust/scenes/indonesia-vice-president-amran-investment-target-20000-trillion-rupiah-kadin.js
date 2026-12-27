module.exports = (L, a) => { const { C } = L; return {
  body: L.skyline('id', 200, 540, 1.05, '#CBD5E1') + L.floor(540)
    + L.coins(440, 535, 6, 1.1) + L.coins(560, 535, 9, 1.1) + L.coins(680, 535, 26, 1.1)
    + L.person(830, 540, 1.1, C.navy) + L.person(910, 540, 1.1, C.red) + L.doc(1010, 330, 0.9, 5, 5) + L.flag('id', 1090, 360, 1, 180),
}; };
