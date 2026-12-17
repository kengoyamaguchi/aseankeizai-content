module.exports = (L, a) => {
  const {C, hills, ground, skyline, shop, pump, bars, arrow, person, flag, clouds} = L;
  return {
    sun: [1080, 130, 44],
    body: hills(450) + ground(540) + clouds([[600, 140, 0.8]]) +
      skyline('th', 960, 540, 0.65) +
      shop(80, 540, 1, C.red) +
      person(330, 540, 0.9, C.navy) +
      pump(440, 540, 0.9) +
      bars(600, 540, 130, [0.8, 0.9], [C.gray, C.teal], 220) +
      arrow(800, 220, 0.6, 'up', C.red) +
      flag('th', 1080, 330, 0.8, 262.5),
  };
};
