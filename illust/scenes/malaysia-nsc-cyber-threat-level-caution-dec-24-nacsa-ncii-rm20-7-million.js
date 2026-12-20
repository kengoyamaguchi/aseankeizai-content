module.exports = (L, a) => {
  const {C, floor, skyline, rack, warn, magnifier, signal, pylon, flag} = L;
  return {
    sun: [1100, 110, 38],
    body: skyline('my', 980, 540, 0.95, '#C5D0C0') + floor(540) +
      pylon(150, 540, 0.8) +
      rack(330, 540, 1.0) + rack(450, 540, 1.0) +
      signal(410, 250, 40, C.red) +
      warn(640, 320, 0.95) + magnifier(760, 470, 0.9) +
      flag('my', 1030, 360, 0.85, 180),
  };
};
