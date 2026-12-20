module.exports = (L, a) => {
  const {C, floor, skyline, thermo, magnifier, car, house, flag, charger} = L;
  return {
    sun: [1100, 120, 40],
    body: skyline('th', 1060, 540, 0.85, '#D9D2C3') + floor(540) +
      flag('th', 120, 330, 0.8, 262) +
      thermo(330, 540, 1.1, 0.55) +
      magnifier(500, 330, 1.0) +
      charger(640, 540, 0.9) +
      car(820, 540, 1.05, C.teal, true) +
      house(1040, 540, 0.8, true),
  };
};
