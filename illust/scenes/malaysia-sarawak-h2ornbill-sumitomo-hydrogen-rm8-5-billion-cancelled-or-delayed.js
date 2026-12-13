module.exports = (L, a) => {
  const {C, hills, ground, factory, bess, pylon, flag, doc, barrier} = L;
  return {
    sun: [760, 140, 50],
    body: hills(420) + ground(500) +
      factory(90, 500, 1.2, '#7FC4C0') + bess(340, 500, 1) + pylon(660, 500, 0.9) +
      flag('my', 800, 300, 1, 200) +
      doc(1040, 330, 0.8, 6, 4) + barrier(930, 430, 160),
  };
};
