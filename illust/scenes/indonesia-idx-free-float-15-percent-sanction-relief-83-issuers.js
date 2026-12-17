module.exports = (L, a) => {
  const {C, hills, ground, skyline, bank, doc, pie, candles, flag} = L;
  return {
    sun: [1090, 130, 44],
    body: hills(520) + ground(520) + skyline('id', 940, 520, 0.9, '#CBD5E1') +
      bank(170, 520, 1.0) +
      pie(520, 330, 80, 0.15, C.red) +
      doc(700, 300, 0.85, -5, 5, [2]) +
      candles(760, 420, 160, 90, [[0.4, 0.6], [0.6, 0.5], [0.5, 0.7], [0.7, 0.65]]) +
      flag('id', 1080, 300, 0.8, 275),
  };
};
