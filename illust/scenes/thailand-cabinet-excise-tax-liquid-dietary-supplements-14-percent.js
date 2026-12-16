module.exports = (L, a) => {
  const {C, hills, ground, skyline, shop, doc, tag, coins, person, flag} = L;
  return {
    sun: [1070, 130, 44],
    body: hills(450) + ground(540) +
      skyline('th', 960, 540, 0.7) +
      shop(110, 540, 1.2, C.teal) +
      doc(440, 340, 0.9, -5, 5, [1, 2]) +
      tag(690, 300, 0.8, -8) +
      person(560, 540, 0.95, C.navy) +
      coins(860, 540, 4, 1.1) +
      flag('th', 1080, 330, 0.8, 262.5),
  };
};
