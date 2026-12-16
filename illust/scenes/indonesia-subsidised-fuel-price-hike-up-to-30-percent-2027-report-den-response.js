module.exports = (L, a) => {
  const {C, hills, ground, pump, car, thermo, tag, flag} = L;
  return {
    sun: [900, 130, 50],
    body: hills(450) + ground(540) +
      pump(260, 540, 1.2) + pump(450, 540, 1.2) +
      car(660, 540, 1, C.red) +
      thermo(860, 500, 1, 0.7) + tag(700, 260, 1, -10) +
      flag('id', 1060, 330, 0.7, 300),
  };
};
