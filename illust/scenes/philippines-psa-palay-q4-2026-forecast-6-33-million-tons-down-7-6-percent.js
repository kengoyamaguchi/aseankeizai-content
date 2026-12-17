module.exports = (L, a) => {
  const {C, hills, ground, sprout, bars, arrow, flag} = L;
  // 地面 y=540。sprout は y+40×s が足元 → s=1.2, y=492。旗は y=330, s=1, pole=210 → 540
  return {
    sun: [1090, 130, 60],
    body: hills(470) + ground(540) +
      sprout(140, 492, 1.2) + sprout(250, 492, 1.2) + sprout(360, 492, 1.2) +
      bars(520, 540, 200, [1, 0.94, 0.92], [C.gray, C.gray, C.red], 230) +
      arrow(830, 330, 0.7, 'down', C.red) +
      flag('ph', 1000, 330, 1, 210),
  };
};
