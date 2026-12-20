module.exports = (L, a) => {
  const {C, hills, ground, solar, bess, pylon, palm, flag} = L;
  return {
    sun: [880, 140, 56],
    body: hills(450) + ground(540) +
      solar(110, 520, 190) + solar(330, 520, 190) +
      bess(610, 540, 1.0) +
      pylon(800, 540, 0.8) +
      palm(930, 540, 0.9) +
      flag('id', 1040, 340, 0.8, 250),
  };
};
