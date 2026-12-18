module.exports = (L, a) => {
  const {C, hills, ground, gasPlant, pylon, wire, factory, chip, flag} = L;
  return {
    sun: [1090, 120, 40],
    body: hills(520) + ground(520) +
      gasPlant(60, 520, 1.3) + gasPlant(240, 520, 1.3) +
      pylon(500, 520, 0.9) + wire([396, 400], [452, 340], 14) + wire([548, 340], [640, 420], 18) +
      factory(640, 520, 1.2, C.teal) + chip(940, 250, 0.55) +
      flag('sg', 1060, 300, 0.8, 275),
  };
};
