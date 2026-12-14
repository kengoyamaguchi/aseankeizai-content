module.exports = (L, a) => {
  const {C, skyline, floor, bank, board, arrow, flag} = L;
  return {
    sun: [1090, 120, 44],
    body: skyline('id', 1050, 540, 0.8, '#CBD5E1') + floor(540) +
      bank(200, 540, 1.2) +
      board(410, 330, 300, 160, [0.45, 0.5, 0.4, 0.62, 0.55, 0.7], C.navy, {}) +
      arrow(765, 430, 0.6, 'up', C.red) + arrow(840, 430, 0.6, 'right', C.blue) +
      flag('id', 1140, 330, 0.9, 233),
  };
};
