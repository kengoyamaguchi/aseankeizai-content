module.exports = (L, a) => {
  const {C, hills, ground, skyline, pump, factory, route, doc, car, clouds} = L;
  return {
    sun: [1080, 130, 44],
    body: hills(450) + ground(540) + clouds([[600, 150, 0.8]]) +
      skyline('vn', 1080, 540, 0.6) +
      factory(60, 540, 1.1) +
      route([[300, 470], [400, 400], [520, 470]], C.red, true) +
      pump(560, 540, 1) + car(760, 540, 0.85, C.blue) +
      doc(940, 500, 0.8, -5, 5),
  };
};
