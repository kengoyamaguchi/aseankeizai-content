module.exports = (L, a) => {
  const {C, hills, ground, skyline, bank, person, doc, flag, clouds} = L;
  return {
    sun: [1060, 130, 40],
    body: hills(440) + ground(540) + clouds([[640, 110, 0.7]]) +
      skyline('my', 130, 540, 0.8) +
      bank(500, 540, 1.1) +
      person(730, 540, 1, C.navy) + person(800, 540, 1, C.gray) +
      doc(900, 280, 0.9, 8, 5, [1]) +
      flag('my', 1060, 360, 0.8, 225),
  };
};
