module.exports = (L, a) => {
  const {C, hills, ground, skyline, stall, doc, stamp, coins, person, flag} = L;
  return {
    sun: [1090, 120, 40],
    body: hills(440) + ground(500) + skyline('id', 110, 500, 0.8) +
      stall(310, 500, 1, C.teal) + doc(620, 410, 1, 4, 5, [2]) + stamp(770, 440, 0.9) +
      coins(870, 500, 4, 1) + person(960, 500, 1, C.navy) +
      flag('id', 1060, 260, 1, 240),
  };
};
