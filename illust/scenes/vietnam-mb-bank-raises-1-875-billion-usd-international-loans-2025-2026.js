module.exports = (L, a) => {
  const {C, floor, skyline, bank, coins, route, arrow, flag} = L;
  return {
    body: skyline('vn', 820, 540, 0.9, '#D3DBE5') + floor(540) +
      bank(330, 540, 1.1) +
      coins(560, 540, 7, 1.1) +
      route([[1000, 200], [800, 150], [600, 260]], C.gold, true) +
      arrow(700, 330, 0.6, 'left', C.red) +
      flag('vn', 1040, 330, 0.8, 262),
  };
};
