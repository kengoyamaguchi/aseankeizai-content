module.exports = (L, a) => { const { C } = L; return {
  sun: [1100, 120, 46],
  body: L.hills(480) + L.ground(480, '#A9C08A')
    + L.turbine(150, 540, 1) + L.solar(280, 520, 180) + L.wire([570, 390], [752, 390], 20) + L.pylon(570, 580, 1) + L.pylon(752, 580, 1)
    + L.factory(880, 580, 1.4) + L.doc(690, 210, 0.7, -5, 5) + L.stamp(760, 205, 0.7),
}; };
