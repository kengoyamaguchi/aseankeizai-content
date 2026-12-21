module.exports = (L, a) => {
  const {C, hills, ground, skyline, rack, chip, doc, stamp, flag, clouds} = L;
  return {
    sun: [1060, 130, 40],
    body: hills(440) + ground(540) + clouds([[620, 110, 0.7]]) +
      skyline('sg', 120, 540, 0.8) +
      rack(470, 540, 1) + rack(560, 540, 1) +
      chip(740, 300, 1.1) +
      doc(900, 290, 0.9, -6, 5, [2]) + stamp(960, 440, 0.7) +
      flag('sg', 1065, 360, 0.8, 225),
  };
};
