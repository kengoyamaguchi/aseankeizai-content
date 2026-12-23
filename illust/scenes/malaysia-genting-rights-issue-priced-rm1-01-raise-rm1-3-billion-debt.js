module.exports = (L, a) => {
  const {C, floor, skyline, candles, doc, coins, flag} = L;
  return {
    body: skyline('my', 1000, 520, 0.9, '#CBD5E1') + floor(520) +
      candles(120, 200, 340, 220, [[0.85,0.75],[0.75,0.7],[0.7,0.72],[0.72,0.45],[0.45,0.4]]) +
      doc(620, 320, 1, -6, 6, [2]) + coins(760, 520, 7, 1) +
      flag('my', 1060, 300, 0.75, 293),
  };
};
