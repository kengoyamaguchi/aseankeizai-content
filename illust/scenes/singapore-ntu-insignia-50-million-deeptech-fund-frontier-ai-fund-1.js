module.exports = (L, a) => {
  const {C, hills, ground, clouds, skyline, chip, brain, coins, sprout, flag} = L;
  // 地面 y=540。旗は y=330, s=0.8, pole=262.5 → 540
  return {
    sun: [1090, 120, 44],
    body: hills(470) + clouds([[560, 130, 0.9]]) + ground(540) +
      skyline('sg', 100, 540, 0.9, '#B9C6D6') +
      chip(430, 520, 1.0) +
      brain(600, 360, 1.0) +
      coins(760, 540, 5, 1) +
      sprout(930, 540, 1.2) +
      flag('sg', 1090, 330, 0.8, 262.5),
  };
};
