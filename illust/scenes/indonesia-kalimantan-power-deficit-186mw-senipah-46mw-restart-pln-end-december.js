module.exports = (L, a) => {
  const {C, hills, ground, gasPlant, pylon, wire, flag, house} = L;
  return {
    sun: [1060, 130, 56],
    body: hills(440) + ground(520) +
      flag('id', 60, 330, 1, 190) + gasPlant(170, 520, 1.3) +
      pylon(450, 520, 0.9) + pylon(760, 520, 0.9) + wire([450, 335], [760, 335], 30) +
      house(930, 520, 1.2, false) + house(1080, 520, 1.0, true),
  };
};
