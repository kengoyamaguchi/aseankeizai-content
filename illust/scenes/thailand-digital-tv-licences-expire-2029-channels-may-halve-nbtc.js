module.exports = (L, a) => {
  const {C, hills, ground, skyline, tower, signal, house, bars, flag, clouds} = L;
  return {
    sun: [1060, 130, 40],
    body: hills(440) + ground(540) + clouds([[640, 110, 0.7]]) +
      skyline('th', 120, 540, 0.8) +
      tower(470, 540, 1.2) + signal(470, 175, 48, C.red) +
      house(650, 540, 1) +
      bars(800, 540, 180, [0.9, 0.75, 0.55, 0.4], [C.navy, C.navy, C.gray, C.gray], 200) +
      flag('th', 1070, 360, 0.8, 225),
  };
};
