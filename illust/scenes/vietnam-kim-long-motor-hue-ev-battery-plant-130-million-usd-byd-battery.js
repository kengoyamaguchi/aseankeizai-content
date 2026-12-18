module.exports = (L, a) => {
  const {C, hills, ground, skyline, factory, bess, car, charger, flag} = L;
  return {
    sun: [1080, 130, 44],
    body: hills(520) + ground(520) + skyline('vn', 870, 520, 0.6, '#CBD5E1') +
      factory(60, 520, 1.1, C.gold) + bess(290, 520, 1.0) +
      car(540, 520, 1.0, C.teal, true) + charger(800, 520, 0.9) +
      flag('vn', 1060, 300, 0.8, 275),
  };
};
