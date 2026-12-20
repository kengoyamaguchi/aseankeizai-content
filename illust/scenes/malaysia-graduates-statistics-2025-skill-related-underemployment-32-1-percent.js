module.exports = (L, a) => {
  const {C, hills, ground, skyline, person, bars, flag} = L;
  return {
    sun: [1090, 130, 44],
    body: hills(450) + ground(540) +
      skyline('my', 90, 540, 0.8) +
      person(380, 540, 0.95, C.navy) + person(440, 540, 0.9, C.red) + person(500, 540, 0.95, C.gold) +
      bars(620, 540, 240, [0.42, 0.6, 0.28], [C.navy, C.red, C.gold], 260) +
      flag('my', 1000, 330, 0.8, 262),
  };
};
