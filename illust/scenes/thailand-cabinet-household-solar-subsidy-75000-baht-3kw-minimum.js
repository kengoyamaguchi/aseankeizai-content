module.exports = (L, a) => {
  const {C, hills, ground, house, solar, bess, bars, flag} = L;
  return {
    sun: [900, 120, 52],
    body: hills(500, '#A8B9C9') + ground(520, C.green) +
      flag('th', 60, 150, 0.9, 411) +
      house(170, 520, 1.2, true) + solar(270, 482, 140) +
      house(500, 520, 1.1, true) + solar(610, 482, 120) +
      bess(780, 520, 0.9) + bars(1010, 520, 90, [0.5, 0.75], [C.navy, C.teal], 160),
  };
};
