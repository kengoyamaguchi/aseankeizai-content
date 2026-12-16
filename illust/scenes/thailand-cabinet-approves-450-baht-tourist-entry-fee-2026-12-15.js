module.exports = (L, a) => {
  const {C, hills, ground, skyline, plane, stamp, coins, person, flag, clouds} = L;
  return {
    sun: [1060, 120, 46],
    body: hills(450) + ground(540) + clouds([[400, 150, 0.9]]) +
      skyline('th', 90, 540, 0.9) +
      plane(800, 190, 1.1) +
      person(560, 540, 1, C.navy) + person(610, 540, 0.95, C.red) +
      coins(740, 540, 5, 1.2) +
      stamp(900, 380, 1.3) +
      flag('th', 1070, 330, 0.8, 262),
  };
};
