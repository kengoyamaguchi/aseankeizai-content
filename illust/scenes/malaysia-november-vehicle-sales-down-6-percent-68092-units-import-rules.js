module.exports = (L, a) => {
  const {C, hills, ground, skyline, factory, car, cship, arrow, flag, sea} = L;
  return {
    sun: [1090, 120, 40],
    body: hills(440) + ground(540) +
      skyline('my', 100, 540, 0.8) +
      factory(330, 540, 1.0) +
      car(600, 540, 0.85, C.red) + car(810, 540, 0.85, C.navy) +
      arrow(930, 280, 0.7, 'down', C.red) +
      flag('my', 1040, 340, 0.8, 250),
  };
};
