module.exports = (L, a) => {
  const {C, hills, ground, skyline, doc, coins, arrow, person, house, flag} = L;
  return {
    sun: [1070, 130, 44],
    body: hills(450) + ground(540) +
      skyline('id', 120, 540, 0.8) +
      house(380, 540, 1.0, true) +
      doc(620, 300, 1.0, -4, 6, [2]) +
      coins(840, 540, 5, 1.0) +
      arrow(960, 330, 0.8, 'down', C.red) +
      person(500, 540, 0.9, C.navy) + person(545, 540, 0.75, C.teal) +
      flag('id', 1060, 340, 0.7, 286),
  };
};
