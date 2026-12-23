module.exports = (L, a) => {
  const {C, floor, skyline, bank, chip, rack, phone, coins, flag} = L;
  return {
    body: skyline('vn', 920, 540, 1, '#CBD5E1') + floor(540) +
      bank(170, 540, 1) + chip(480, 360, 1) + rack(640, 540, 1) +
      coins(800, 540, 5, 0.9) + flag('vn', 1060, 330, 0.75, 280),
  };
};
