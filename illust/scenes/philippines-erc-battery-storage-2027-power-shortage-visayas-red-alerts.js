module.exports = (L, a) => { const { C } = L; return {
  sun: [1080, 120, 54],
  body: L.hills(440) + L.ground(480, '#B9C79A') + L.wire([180, 330], [400, 330], 26)
    + L.pylon(150, 540, 1.1) + L.pylon(400, 540, 1.1) + L.bess(620, 555, 1.25) + L.solar(860, 555, 180)
    + L.warn(620, 300, 0.9) + L.flag('ph', 1080, 330, 0.9, 167),
}; };
