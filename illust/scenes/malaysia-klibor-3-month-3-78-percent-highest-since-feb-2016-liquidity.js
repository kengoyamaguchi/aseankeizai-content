module.exports = (L, a) => {
  const {C, hills, ground, clouds, skyline, bank, board, arrow, coins, flag} = L;
  // 地面 y=540。旗は y=330, s=0.8, pole=262.5 → 540
  return {
    sun: [1090, 120, 44],
    body: hills(470) + clouds([[560, 130, 0.9]]) + ground(540) +
      skyline('my', 100, 540, 0.9, '#B9C6D6') +
      bank(400, 540, 1.0) +
      board(560, 300, 300, 190, [0.2, 0.3, 0.4, 0.45, 0.6, 0.8], C.navy) +
      arrow(920, 330, 0.8, 'up', C.red) +
      coins(1010, 540, 5, 1) +
      flag('my', 1090, 330, 0.8, 262.5),
  };
};
