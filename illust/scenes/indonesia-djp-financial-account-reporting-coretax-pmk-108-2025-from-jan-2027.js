module.exports = (L, a) => {
  const {C, floor, bank, doc, coins, safe, flag} = L;
  return {
    sun: [1060, 120, 44],
    body: floor(540) + bank(250, 540, 1.0) +
      doc(510, 505, 1.0, -6, 6, [2]) + doc(700, 515, 0.9, 7, 6) +
      coins(850, 540, 3, 0.9) + safe(1000, 540, 0.9) + flag('id', 1105, 380, 0.9, 178),
  };
};
