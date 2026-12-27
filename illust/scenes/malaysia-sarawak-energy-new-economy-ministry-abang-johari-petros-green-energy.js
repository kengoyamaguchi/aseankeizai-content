module.exports = (L, a) => { const { C } = L; return {
  sun: [1070, 125, 52],
  body: L.clouds([[600, 150, 0.9]]) + L.hills(430, '#A9BFA6') + L.ground(500)
    + L.blocks(120, 500, [[0, 90, 150], [100, 110, 210], [220, 80, 130]], C.navy)
    + L.pylon(480, 500, 1) + L.wire([480, 300], [690, 390], 26)
    + L.gasPlant(620, 500, 1.3) + L.turbine(890, 500, 0.85) + L.solar(960, 520, 170)
    + L.person(400, 560, 1, C.red),
}; };
