module.exports = (L, a) => {
  const {C, hills, ground, skyline, house, person, coins, sprout, doc, flag} = L;
  return {
    sun: [1080, 130, 44],
    body: hills(450) + ground(540) +
      skyline('id', 110, 540, 0.85) +
      house(360, 540, 1.0, true) +
      person(560, 540, 0.95, C.navy) + person(615, 540, 0.8, C.teal) +
      coins(760, 540, 6, 1.0) +
      sprout(880, 540, 1.0) +
      doc(700, 260, 0.8, -6, 4, [1]) +
      flag('id', 1000, 340, 0.8, 250),
  };
};
