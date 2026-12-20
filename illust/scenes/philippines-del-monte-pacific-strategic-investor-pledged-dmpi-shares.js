module.exports = (L, a) => {
  const {C, floor, skyline, bank, safe, doc, coins, flag} = L;
  return {
    body: skyline('ph', 1080, 540, 0.8, '#D3DBE5') + floor(540) +
      bank(260, 540, 1.0) +
      safe(520, 540, 1.0) +
      doc(720, 500, 1.0, -5, 5, [1]) +
      coins(900, 540, 5, 1.0) +
      flag('ph', 1030, 330, 0.8, 262),
  };
};
