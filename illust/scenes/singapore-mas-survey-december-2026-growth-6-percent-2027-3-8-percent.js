module.exports = (L, a) => {
  const {C, hills, ground, skyline, bars, arrow, brain, flag, clouds} = L;
  return {
    sun: [1070, 110, 40],
    body: hills(450) + ground(540) + clouds([[500, 140, 0.9]]) +
      skyline('sg', 110, 540, 0.9) +
      bars(560, 540, 200, [0.77, 0.92, 0.48, 0.58], [C.gray, C.navy, C.gray, C.navy], 220) +
      arrow(860, 330, 1.1, 'up', C.teal) +
      brain(1030, 300, 0.9) +
      flag('sg', 1100, 420, 0.5, 240),
  };
};
