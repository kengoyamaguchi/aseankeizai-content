module.exports = (L, a) => {
  const {C, hills, ground, skyline, chip, doc, magnifier, coins, tag, flag} = L;
  return {
    sun: [1070, 130, 44],
    body: hills(450) + ground(540) +
      skyline('sg', 80, 540, 0.85) +
      chip(560, 330, 1.0) +
      doc(760, 300, 1.0, 4, 6, [1, 3]) +
      magnifier(860, 420, 0.9) +
      coins(640, 540, 6, 1.0) +
      tag(470, 230, 0.9, -8) +
      flag('sg', 1060, 340, 0.7, 286),
  };
};
