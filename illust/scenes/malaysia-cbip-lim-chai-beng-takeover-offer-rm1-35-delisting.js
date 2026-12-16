module.exports = (L, a) => {
  const {C, hills, ground, palm, factory, doc, coins, flag} = L;
  return {
    sun: [1080, 120, 44],
    body: hills(450) + ground(540) +
      palm(90, 540, 1) + palm(240, 540, 0.8) +
      factory(380, 540, 1) +
      doc(720, 540, 0.9, -6, 4) +
      coins(880, 540, 4, 0.9) +
      flag('my', 1060, 330, 0.7, 300),
  };
};
