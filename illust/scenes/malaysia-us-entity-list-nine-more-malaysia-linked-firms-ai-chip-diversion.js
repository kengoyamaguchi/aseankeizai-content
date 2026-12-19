module.exports = (L, a) => {
  const {C, floor, skyline, rack, chip, barrier, doc, flag} = L;
  return {
    body: skyline('my', 860, 540, 0.85, '#D3DBE5') + floor(540) +
      rack(170, 540, 1.0) + rack(300, 540, 1.0) +
      barrier(470, 540, 220) +
      chip(800, 300, 0.9) +
      doc(560, 250, 0.8, -5, 4, [0]) +
      flag('my', 1040, 340, 0.8, 250),
  };
};
