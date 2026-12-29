module.exports = (L, a) => {
  const {C, skyline, floor, doc, route, coins, stamp, blocks, flag, arrow} = L;
  return { body: skyline('ph', 1000, 540, 0.9, '#CBD5E1') + floor(540) + doc(170, 500, 1.35, -3, 7, [1, 4]) + arrow(320, 390, 0.7, 'right', C.navy) + doc(460, 500, 1.05, -4, 5, [1]) + doc(640, 500, 1.05, 4, 3, [2]) + stamp(705, 450, 0.95) + coins(790, 540, 4, 1) + coins(870, 540, 7, 1) + flag('ph', 1100, 330, 0.9, 233) };
};
