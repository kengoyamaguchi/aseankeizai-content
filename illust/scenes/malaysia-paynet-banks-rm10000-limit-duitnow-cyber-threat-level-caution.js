module.exports = (L, a) => {
  const {C, floor, skyline, bank, barrier, warn, coins, flag} = L;
  return {
    sun: [1100, 110, 38],
    body: skyline('my', 1000, 540, 0.95, '#C5D0C0') + floor(540) +
      bank(250, 540, 0.95) + barrier(470, 470, 260) + coins(800, 540, 5, 0.9) +
      warn(560, 300, 0.95) + flag('my', 1040, 360, 0.85, 212),
  };
};
