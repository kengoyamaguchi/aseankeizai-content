module.exports = (L, a) => {
  const {C, hills, ground, car, charger, bars, arrow, flag} = L;
  return {
    sun: [1040, 130, 52],
    body: hills(450) + ground(540) +
      car(210, 540, 1.1, C.teal, true) + charger(440, 540, 1) + car(640, 540, 1.0, C.gold, true) +
      bars(830, 540, 200, [0.3, 0.6, 1.0], [C.blue, C.teal, C.green], 220) +
      arrow(930, 250, 0.7, 'up', C.green) + flag('id', 1100, 340, 0.8, 250),
  };
};
