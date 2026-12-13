module.exports = (L, a) => {
  const {C, floor, bank, doc, stamp, coins, skyline, flag} = L;
  return {
    sun: [1040, 130, 54],
    body: skyline('ph', 930, 540, 0.75, '#CBD5E1') + floor(540) +
      bank(200, 540, 1.0) +
      doc(470, 540, 0.9, -3, 5, [2]) + stamp(585, 515, 0.6) +
      coins(680, 540, 5, 0.9) +
      flag('ph', 1100, 350, 1, 190),
  };
};
