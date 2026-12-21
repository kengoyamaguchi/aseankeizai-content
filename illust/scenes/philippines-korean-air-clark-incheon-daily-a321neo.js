module.exports = (L, a) => {
  const {C, hills, ground, skyline, plane, palm, route, flag, clouds} = L;
  return {
    sun: [1050, 140, 40],
    body: hills(450) + ground(540) + clouds([[700, 120, 0.8], [300, 160, 0.6]]) +
      skyline('ph', 120, 540, 0.85) +
      route([[380, 360], [600, 180], [900, 220]], C.red, true) +
      plane(560, 250, 1.1) + plane(900, 170, 0.55) +
      palm(820, 540, 1) + palm(950, 540, 0.8) +
      flag('ph', 1040, 330, 0.8, 262),
  };
};
