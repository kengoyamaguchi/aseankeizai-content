module.exports = (L, a) => {
  const {C, floor, skyline, bank, safe, coins, arrow, flag} = L;
  return {
    sun: [1080, 120, 44],
    body: skyline('ph', 980, 530, 1, '#CBD5E1') + floor(530) +
      bank(250, 530, 0.9) + safe(520, 530, 0.85) + coins(680, 530, 5, 1) +
      arrow(820, 330, 1, 'up', C.green) + flag('ph', 1060, 355, 0.9, 194),
  };
};
