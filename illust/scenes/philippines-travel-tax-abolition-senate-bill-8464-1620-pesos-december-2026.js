module.exports = (L, a) => { const { C } = L; return {
  sun: [1100, 130, 46],
  body: L.clouds([[620, 130, 0.9], [880, 220, 0.8]]) + L.skyline('ph', 960, 540, 0.9, '#CBD5E1') + L.floor(540)
    + L.plane(700, 230, 1.2) + L.person(150, 540, 1.1, C.navy) + L.person(230, 540, 1.1, C.teal) + L.person(310, 540, 0.8, C.gold)
    + L.barrier(390, 468, 230) + L.doc(740, 500, 0.95, 4, 5) + L.coins(860, 535, 5, 1) + L.flag('ph', 1080, 350, 1, 190),
}; };
