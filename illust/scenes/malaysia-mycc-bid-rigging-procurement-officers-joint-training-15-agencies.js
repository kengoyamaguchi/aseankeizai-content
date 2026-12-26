module.exports = (L, a) => { const { C } = L; return {
  body: L.skyline('my', 1050, 540, 0.95, '#C5D0C0') + L.floor(540)
    + L.person(130, 540, 1.15, C.navy) + L.person(215, 540, 1.15, C.teal) + L.person(300, 540, 1.15, C.navy)
    + L.doc(470, 420, 1.05, -5, 6, [2]) + L.doc(650, 420, 1.05, 3, 6, [2]) + L.magnifier(810, 330, 1.1) + L.flag('my', 920, 350, 0.95, 200),
}; };
