module.exports = (L, a) => {
  const {C, hills, ground, skyline, solar, bess, pylon, flag, doc} = L;
  return {
    sun: [1080, 130, 48],
    body: hills(470) + skyline('my', 980, 520, 0.8, '#D9D2C3') + ground(520) +
      flag('my', 110, 300, 0.8, 275) +
      solar(240, 560, 220) +
      solar(500, 560, 220) +
      bess(820, 560, 1.0) +
      pylon(1060, 560, 0.8) +
      doc(620, 300, 0.8, -6, 4, [1]),
  };
};
