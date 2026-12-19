module.exports = (L, a) => {
  const {C, hills, ground, gasPlant, factory, solar, route, flag} = L;
  return {
    sun: [1090, 120, 42],
    body: hills(430) + ground(500) +
      gasPlant(90, 500, 1.0) + factory(720, 500, 0.95) + solar(430, 500, 170) +
      route([[300, 300], [520, 200], [740, 300]], C.teal, true) +
      flag('id', 1060, 330, 0.8, 212.5),
  };
};
