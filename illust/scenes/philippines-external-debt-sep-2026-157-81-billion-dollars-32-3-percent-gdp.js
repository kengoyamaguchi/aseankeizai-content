module.exports = (L, a) => {
  const {C, floor, bank, flag, bars, coins, arrow} = L;
  return {
    sun: [1090, 120, 44],
    body: floor(540) + bank(230, 540, 1.0) + flag('ph', 470, 310, 1, 230) +
      bars(640, 540, 300, [0.45, 0.6, 0.8], [C.navy, C.navy, C.red], 240) +
      coins(1050, 540, 5, 1) + arrow(1100, 250, 0.8, 'up', C.red),
  };
};
