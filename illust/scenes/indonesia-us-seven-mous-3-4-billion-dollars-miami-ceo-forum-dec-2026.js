module.exports = (L, a) => {
  const {C, hills, ground, clouds, skyline, flag, doc, stamp, gasPlant, pump} = L;
  // 地面 y=540。旗は y=330, s=0.8, pole=262.5 → 540
  return {
    sun: [1090, 120, 44],
    body: hills(470) + clouds([[600, 130, 0.9]]) + ground(540) +
      skyline('id', 100, 540, 0.9, '#B9C6D6') +
      flag('id', 340, 330, 0.8, 262.5) +
      doc(520, 540, 1.0, -4, 5, [0, 2]) + stamp(640, 540, 0.8) +
      flag('us', 780, 330, 0.8, 262.5) +
      gasPlant(900, 540, 0.9) + pump(1110, 540, 0.9),
  };
};
