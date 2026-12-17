module.exports = (L, a) => {
  const {C, hills, ground, skyline, gasPlant, rack, bolt, flag} = L;
  return {
    sun: [1060, 140, 56],
    body: hills(450) + skyline('my', 940, 540, 0.95, '#CBD5E1') + ground(540) +
      gasPlant(150, 540, 1.4) + rack(430, 540, 0.9) + rack(530, 540, 0.9) +
      bolt(330, 300, 1) + flag('my', 1090, 340, 0.8, 250),
  };
};
