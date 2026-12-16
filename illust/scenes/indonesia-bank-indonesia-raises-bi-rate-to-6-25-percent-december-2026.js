module.exports = (L, a) => {
  const {C, hills, ground, skyline, bank, arrow, coins, note, person, flag, clouds} = L;
  return {
    sun: [1070, 130, 44],
    body: hills(450) + ground(540) + clouds([[760, 150, 0.9]]) +
      skyline('id', 960, 540, 0.75) +
      coins(250, 540, 4, 1.1) +
      note(260, 330, 1, -12, C.green) +
      bank(600, 540, 1.1) +
      arrow(860, 270, 1, 'up', C.red) +
      person(800, 540, 0.95, C.navy) +
      flag('id', 1060, 350, 0.8, 237.5),
  };
};
