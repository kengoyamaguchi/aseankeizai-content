module.exports = (L, a) => {
  const {C, hills, ground, skyline, house, person, coins, doc, flag} = L;
  return {
    sun: [1090, 130, 44],
    body: hills(450) + ground(540) +
      skyline('id', 90, 540, 0.8) +
      house(380, 540, 1.0, false) +
      coins(570, 540, 7, 1.0) +
      person(690, 540, 0.95, C.navy) + person(750, 540, 0.85, C.teal) +
      doc(880, 280, 0.8, -6, 4, [0]) +
      flag('id', 1020, 330, 0.8, 262),
  };
};
