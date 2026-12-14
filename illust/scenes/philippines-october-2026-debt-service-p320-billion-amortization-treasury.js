module.exports = (L, a) => {
  const {C, skyline, floor, doc, coins, bars, arrow, flag} = L;
  return {
    sun: [1090, 120, 44],
    body: skyline('ph', 1040, 540, 0.75, '#CBD5E1') + floor(540) +
      doc(180, 500, 1.3, 0, 6, [2]) + coins(390, 540, 6, 1.1) +
      bars(480, 540, 240, [0.2, 0.25, 0.95], [C.blue, C.blue, C.red], 220) +
      arrow(790, 400, 0.7, 'up', C.red) + flag('ph', 1130, 360, 0.85, 212),
  };
};
