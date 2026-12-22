module.exports = (L, a) => {
  const {C, floor, bank, thermo, sprout, board, flag} = L;
  return {
    sun: [1100, 110, 40],
    body: floor(520) +
      bank(250, 520, 1) +
      thermo(520, 520, 1, 0.75) +
      sprout(620, 520, 1) +
      board(700, 140, 320, 220, [0.75, 0.6, 0.42, 0.45, 0.58], C.teal) +
      flag('ph', 1090, 330, 0.8, 237.5),
  };
};
