module.exports = (L, a) => {
  const {C, hills, ground, skyline, bank, doc, coins, person, flag} = L;
  return {
    sun: [1090, 120, 40],
    body: hills(440) + ground(500) + skyline('ph', 120, 500, 0.8) +
      bank(600, 500, 1) + doc(310, 400, 1, -6, 5, [1, 3]) +
      coins(880, 500, 5, 1) + person(800, 500, 1, C.navy) +
      flag('ph', 1040, 240, 1, 260),
  };
};
