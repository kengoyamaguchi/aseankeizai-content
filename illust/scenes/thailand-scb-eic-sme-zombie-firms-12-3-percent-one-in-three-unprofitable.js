module.exports = (L, a) => { const { C } = L; return {
  sun: [1100, 130, 48],
  body: L.skyline('th', 1060, 470, 0.85, '#D6C9B0') + L.ground(470, '#C9B68A') + L.ground(560, '#B9A47A')
    + L.shop(90, 560, 1.35, C.teal) + L.shop(300, 560, 1.35, C.blue) + L.shop(510, 560, 1.35, '#A9AFB8')
    + L.coins(700, 555, 2, 1) + L.doc(810, 520, 0.95, 5, 5, [3]) + L.magnifier(890, 480, 0.9),
}; };
