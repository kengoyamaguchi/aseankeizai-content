module.exports = (L, a) => {
  const {C, hills, ground, skyline, train, plane, gavel, doc, flag} = L;
  return {
    sun: [1090, 120, 40],
    body: hills(450) + ground(540) +
      skyline('th', 70, 540, 0.8) +
      train(330, 540, 0.9, 3) +
      plane(640, 140, 0.6) +
      doc(780, 260, 0.8, -6, 4, [1]) +
      gavel(900, 330, 0.9) +
      flag('th', 1050, 340, 0.8, 250),
  };
};
