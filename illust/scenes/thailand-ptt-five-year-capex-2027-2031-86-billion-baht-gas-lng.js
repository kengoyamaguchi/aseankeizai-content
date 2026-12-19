module.exports = (L, a) => {
  const {C, hills, ground, gasPlant, pylon, wire, factory, bars, flag} = L;
  return {
    sun: [1110, 130, 40],
    body: hills(450, '#C9BFA8') + ground(500, '#D8C9A6') +
      gasPlant(100, 500, 1.3) + pylon(380, 500, 0.9) + wire([380, 310], [560, 380], 20) +
      factory(480, 500, 1.0, C.gold) +
      bars(700, 500, 220, [0.7, 1, 0.5, 0.3, 0.33], [C.navy, C.red, C.navy, C.navy, C.navy], 170) +
      flag('th', 1040, 300, 0.9, 222),
  };
};
