module.exports = (L, a) => {
  const {C, hills, ground, skyline, factory, coins, doc, stamp} = L;
  return {
    sun: [1090, 120, 48],
    body: hills(430) + ground(540, C.green) +
      skyline('id', 1000, 540, 0.9, '#C5D0C0') +
      factory(100, 540, 1.0, '#E9B44C') + factory(330, 540, 0.8, '#E9B44C') +
      coins(540, 540, 5, 1.0) + doc(700, 512, 0.9, 0, 5) + stamp(790, 490, 0.8),
  };
};
