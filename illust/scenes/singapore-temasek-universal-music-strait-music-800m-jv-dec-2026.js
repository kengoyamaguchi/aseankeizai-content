module.exports = (L, a) => {
  const {C, hills, ground, clouds, skyline, safe, coins, doc, flag} = L;
  // 地面 y=540。旗は y=330 s=0.8 pole=262.5 → 540
  return {
    sun: [1090, 120, 46],
    body: hills(480) + clouds([[640, 120, 1]]) + ground(540) +
      skyline('sg', 250, 540, 0.8, '#B9C6D6') +
      safe(560, 540, 1.0) +
      coins(700, 540, 6, 1.0) +
      doc(830, 512, 0.9, 0, 5, [1, 3]) +
      flag('sg', 930, 330, 0.8, 262.5) +
      flag('cn', 1050, 330, 0.8, 262.5),
  };
};
