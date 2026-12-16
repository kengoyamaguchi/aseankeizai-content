module.exports = (L, a) => {
  const {C, hills, ground, skyline, shop, doc, stamp, coins, sprout, flag} = L;
  return {
    sun: [1100, 130, 36],
    body: hills(470) + ground(520) +
      skyline('vn', 140, 520, 0.95) +
      shop(330, 520, 1.2, C.teal) +
      doc(620, 460, 1.0, 4, 5, [0]) + stamp(700, 300, 0.85) +
      coins(820, 520, 5, 1.0) + sprout(910, 480, 0.9) +
      flag('vn', 1030, 330, 0.85, 224),
  };
};
