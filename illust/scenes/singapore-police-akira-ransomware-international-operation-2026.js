module.exports = (L, a) => {
  const {C, hills, ground, skyline, rack, magnifier, warn, flag, clouds} = L;
  return {
    sun: [1070, 110, 40],
    body: hills(450) + ground(540) + clouds([[540, 130, 0.9]]) +
      skyline('sg', 100, 540, 0.8) +
      rack(520, 540, 1) + rack(630, 540, 1) +
      magnifier(900, 330, 1.2) +
      warn(1090, 300, 1.0) +
      flag('sg', 1100, 400, 0.5, 280),
  };
};
