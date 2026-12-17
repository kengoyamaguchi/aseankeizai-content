module.exports = (L, a) => {
  const {C, hills, ground, skyline, bank, tag, arrow, coins, flag, clouds} = L;
  // 地面 y=540。旗は y=330, s=0.9, pole=233 → 540
  return {
    sun: [1060, 130, 40],
    top: '#F3EEE4', bot: '#E6D8BE',
    body: clouds([[640, 140, 1]]) + hills(440) + skyline('ph', 120, 540, 0.9) + ground(540, '#D8C8A6') +
      bank(450, 540, 1.0) +
      tag(660, 330, 1.0, -12) + arrow(850, 300, 0.9, 'up', C.red) +
      coins(930, 540, 5, 1) +
      flag('ph', 1080, 330, 0.9, 233),
  };
};
