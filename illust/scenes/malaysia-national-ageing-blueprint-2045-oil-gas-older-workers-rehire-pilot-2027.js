module.exports = (L, a) => {
  const {C, hills, ground, skyline, person, gasPlant, doc, flag, clouds} = L;
  return {
    sun: [1070, 110, 40],
    body: hills(450) + ground(540) + clouds([[520, 140, 0.9]]) +
      skyline('my', 110, 540, 0.9) +
      person(480, 540, 1, C.navy) + person(540, 540, 0.9, C.gray) +
      gasPlant(700, 540, 1.0) +
      doc(950, 320, 1.0, -5, 5, [1, 2]) +
      flag('my', 1090, 340, 0.75, 267),
  };
};
