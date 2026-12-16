module.exports = (L, a) => {
  const {C, floor, skyline, house, doc, stamp, arrow, flag, coins} = L;
  return {
    sun: [1090, 120, 46],
    body: skyline('ph', 330, 540, 1.1, '#CBD5E1') + floor(540) +
      house(560, 540, 1.3, true) +
      doc(760, 512, 1.0, 0, 5, [0, 2]) + stamp(880, 480, 0.7) +
      arrow(990, 470, 0.9, 'down', C.red) +
      flag('ph', 1090, 360, 0.7, 257) + coins(150, 560, 4, 1.0),
  };
};
