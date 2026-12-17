module.exports = (L, a) => {
  const {C, hills, ground, skyline, shop, person, env, coins, flag, clouds} = L;
  // 地面 y=540。旗は y=330, s=0.9, pole=233 → 540
  return {
    sun: [1060, 130, 40],
    top: '#F4EEE2', bot: '#EADBC0',
    body: clouds([[620, 150, 1]]) + hills(440) + skyline('id', 140, 540, 0.9) + ground(540, '#D9C9A6') +
      shop(420, 540, 1.0, C.teal) +
      person(640, 540, 0.95, C.navy) + person(730, 540, 0.9, C.red) +
      env(700, 330, 1.0) +
      coins(860, 540, 4, 1) +
      flag('id', 1080, 330, 0.9, 233),
  };
};
