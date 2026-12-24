module.exports = (L, a) => {
  const {C, hills, ground, factory, blocks, doc, stamp, arrow, flag} = L;
  return {
    sun: [1060, 140, 44],
    body: hills(500) + ground(500) +
      factory(70, 500, 1.1, C.gold) +
      blocks(360, 500, [[0, 90, 160], [100, 70, 120], [180, 90, 190]], '#94A3B8') +
      doc(680, 230, 1, 6, 5, [2]) + stamp(780, 340, 0.9) +
      arrow(900, 260, 0.55, 'down', C.red) +
      flag('ph', 1090, 300, 0.8, 250),
  };
};
