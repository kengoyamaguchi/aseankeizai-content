module.exports = (L, a) => {
  const {C, hills, ground, gasPlant, pylon, wire, house, flag} = L;
  return {
    sun: [1090, 130, 44],
    body: hills(450) + ground(500, C.green) +
      gasPlant(70, 500, 1.5) + pylon(520, 500, 1.2) + pylon(800, 500, 1.2) +
      wire([520, 262], [800, 262], 22) + house(1000, 500, 1.3, true) +
      flag('ph', 1110, 300, 0.8, 250),
  };
};
