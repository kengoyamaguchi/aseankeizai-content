module.exports = (L, a) => {
  const {C, floor, skyline, doc, stamp, rack, env, flag} = L;
  return {
    sun: [1100, 110, 38],
    body: skyline('ph', 980, 540, 0.95, '#C5D0DC') + floor(540) +
      rack(240, 540, 1) + doc(470, 500, 1.2, -4, 6, [1, 3]) + stamp(640, 440, 0.9) +
      env(790, 400, 0.9) + flag('ph', 1040, 360, 0.85, 212),
  };
};
