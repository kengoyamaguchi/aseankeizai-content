module.exports = (L, a) => {
  const {C, floor, skyline, bank, doc, coins, flag} = L;
  return {
    body: skyline('vn', 120, 540, 0.9, '#CBD5E1') + floor(540) +
      bank(520, 540, 1) +
      doc(740, 540, 0.9, -6, 4) + coins(900, 540, 4, 0.9) +
      flag('vn', 1060, 330, 0.7, 300),
  };
};
