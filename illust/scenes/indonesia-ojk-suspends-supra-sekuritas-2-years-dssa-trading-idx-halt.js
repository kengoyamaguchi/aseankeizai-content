module.exports = (L, a) => {
  const {C, floor, skyline, bank, candles, barrier, doc, stamp, flag} = L;
  return {
    body: skyline('id', 1040, 560, 0.6, '#D3DBE5') + floor(560) +
      bank(220, 560, 1.0) +
      candles(470, 160, 360, 250, [[0.5, 0.6], [0.6, 0.55], [0.55, 0.7], [0.7, 0.62], [0.62, 0.66]]) +
      barrier(470, 520, 360) +
      doc(900, 380, 0.8, -6, 5, [1]) + stamp(960, 430, 0.8) +
      flag('id', 1080, 300, 0.8, 325),
  };
};
