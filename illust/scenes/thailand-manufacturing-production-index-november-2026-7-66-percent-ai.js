module.exports = (L, a) => {
  const {C, skyline, floor, factory, rack, bars, tower} = L;
  return {
    sun: [1090, 120, 44],
    body: skyline('th', 1000, 540, 0.95, '#DCCDB4') + floor(540) +
      factory(80, 540, 1.3, '#E9B44C') + rack(460, 540, 1.2) + rack(570, 540, 1.2) +
      bars(700, 540, 230, [0.2, 0.9], [C.navy, C.red], 280),
  };
};
