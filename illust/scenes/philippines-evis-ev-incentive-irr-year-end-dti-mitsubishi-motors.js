module.exports = (L, a) => {
  const {C, hills, ground, factory, car, charger, doc, stamp, flag, clouds} = L;
  return {
    sun: [1060, 130, 40],
    body: hills(440) + ground(540) + clouds([[600, 120, 0.7]]) +
      factory(160, 540, 1.1) +
      car(520, 540, 1.2, C.teal, true) + charger(700, 540, 1) +
      doc(850, 290, 1, -5, 6, [2]) + stamp(930, 420, 0.8) +
      flag('ph', 1060, 360, 0.8, 225),
  };
};
