module.exports = (L, a) => {
  const {C, hills, ground, solar, bess, pylon, wire, flag} = L;
  return {
    sun: [1050, 130, 56],
    body: hills(430, '#A8B9C9') + ground(470, C.green) +
      solar(90, 500, 170) + solar(320, 504, 170) +
      solar(70, 556, 190) + solar(320, 560, 170) +
      bess(610, 540, 1) +
      pylon(900, 560, 0.8) + wire([790, 462], [850, 440], 12) +
      flag('ph', 1040, 350, 1, 210),
  };
};
