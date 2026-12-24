module.exports = (L, a) => {
  const {C, hills, ground, skyline, bank, board, thermo, magnifier, flag} = L;
  return {
    sun: [1070, 130, 44],
    body: hills(510) + ground(510) + skyline('ph', 860, 510, 0.9, '#CBD5E1') +
      bank(190, 510, 1.0) +
      board(420, 200, 300, 200, [0.3, 0.2, 0.45, 0.4, 0.32], C.navy) +
      thermo(780, 510, 1.0, 0.8) +
      flag('ph', 1090, 320, 0.8, 237),
  };
};
