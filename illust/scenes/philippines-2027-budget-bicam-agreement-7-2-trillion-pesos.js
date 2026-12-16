module.exports = (L, a) => {
  const {C, skyline, floor, doc, stamp, gavel, coins, flag} = L;
  return {
    sun: [1090, 130, 44],
    body: skyline('ph', 1000, 540, 1, '#CBD5E1') + floor(540) +
      doc(380, 500, 1.3, -4, 6, [1, 3]) + stamp(560, 400, 1) + gavel(700, 360, 1) +
      coins(860, 540, 6, 1) + flag('ph', 1090, 330, 0.9, 233),
  };
};
