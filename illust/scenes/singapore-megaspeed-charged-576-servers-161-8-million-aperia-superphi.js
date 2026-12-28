module.exports = (L, a) => { const { C } = L; return {
  body: L.skyline('sg', 1050, 540, 0.85, '#C5D0DC') + L.floor(540)
    + L.rack(170, 540, 1.1) + L.rack(290, 540, 1.1) + L.route([[370, 330], [470, 220], [570, 330]], C.red)
    + L.rack(640, 540, 1.1) + L.gavel(810, 420, 1) + L.doc(450, 520, 0.8, -4, 5, [1]),
}; };
