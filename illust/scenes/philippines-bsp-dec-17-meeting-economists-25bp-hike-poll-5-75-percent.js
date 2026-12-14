module.exports = (L, a) => {
  const {C, hills, ground, clouds, skyline, bank, thermo, arrow, coins, flag} = L;
  // 地面 y=540。旗は y=330, s=0.8, pole=262.5 → 540
  return {
    sun: [1090, 120, 44],
    body: hills(470) + clouds([[560, 130, 0.9]]) + ground(540) +
      skyline('ph', 110, 540, 0.9, '#B9C6D6') +
      bank(430, 540, 1.0) +
      thermo(640, 540, 1.0, 0.85) +
      arrow(790, 330, 0.8, 'up', C.red) +
      coins(930, 540, 5, 1) +
      flag('ph', 1090, 330, 0.8, 262.5),
  };
};
