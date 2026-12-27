module.exports = (L, a) => { const { C } = L; return {
  body: L.skyline('sg', 880, 540, 1, '#CBD5E1') + L.floor(540)
    + L.brain(230, 330, 1.1)
    + L.route([[370, 330], [470, 250], [590, 360]], C.red, true)
    + L.rack(610, 540, 1.25) + L.rack(740, 540, 1.25)
    + L.warn(420, 480, 0.9)
    + L.magnifier(930, 400, 1.1),
}; };
