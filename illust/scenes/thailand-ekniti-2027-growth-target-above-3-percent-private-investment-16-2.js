module.exports = (L, a) => { const { C } = L; return {
  sun: [1090, 120, 44],
  body: L.skyline('th', 880, 480, 0.85, '#D6C9B0') + L.ground(480, '#C9B68A')
    + L.factory(70, 520, 1.3) + L.bars(350, 520, 260, [0.6, 0.8, 1], [C.navy, C.navy, C.red], 290)
    + L.stall(750, 565, 0.85, C.teal) + L.person(860, 565, 0.95, C.navy) + L.flag('th', 1080, 300, 1, 180),
}; };
