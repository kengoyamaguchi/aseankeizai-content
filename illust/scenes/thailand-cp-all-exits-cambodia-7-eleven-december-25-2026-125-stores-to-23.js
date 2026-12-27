module.exports = (L, a) => { const { C } = L; return {
  sun: [1090, 130, 48],
  body: L.hills(450) + L.ground(450, '#C9B68A') + L.ground(560, '#B9A47A')
    + L.shop(90, 560, 1.7, C.blue) + L.shop(330, 560, 1.7, '#A9AFB8')
    + L.bars(640, 545, 360, [1, 0.9, 0.5, 0.31, 0.18], [C.navy, C.navy, C.navy, C.navy, C.red], 320)
    + L.person(1080, 560, 1, C.teal) + L.arrow(900, 230, 0.7, 'down', C.red),
}; };
