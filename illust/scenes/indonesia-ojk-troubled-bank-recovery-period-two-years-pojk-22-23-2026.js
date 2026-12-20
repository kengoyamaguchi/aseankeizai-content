module.exports = (L, a) => {
  const {C, floor, skyline, bank, doc, stamp, safe, flag} = L;
  return {
    body: skyline('id', 1080, 540, 0.85, '#D6DDE6') + floor(540) +
      bank(270, 540, 1.1) +
      doc(560, 500, 1.1, -4, 6, [2]) +
      stamp(690, 320, 0.8) +
      safe(800, 540, 0.95) +
      flag('id', 1000, 330, 0.8, 262),
  };
};
