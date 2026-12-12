module.exports = (L, a) => {
  const {C, floor, bank, coins, bars, arrow, flag} = L;
  // 床 y=540。旗は y=330, s=0.9, pole=233 → 540
  return {
    floor: 540,
    body: floor(540) +
      bank(250, 540, 1.0) +
      coins(470, 540, 6, 1) + coins(550, 540, 4, 1) +
      bars(660, 540, 280, [0.5, 0.55, 0.62, 0.7], [C.navy, C.navy, C.navy, C.red], 240) +
      arrow(1040, 400, 0.5, 'up', '#3E9C6A') +
      flag('ph', 1100, 330, 0.9, 233),
  };
};
