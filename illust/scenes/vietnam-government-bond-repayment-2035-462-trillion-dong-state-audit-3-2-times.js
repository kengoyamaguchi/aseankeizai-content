module.exports = (L, a) => {
  const {C, hills, ground, blocks, bank, coins, bars, doc, magnifier, flag} = L;
  // 地面 y=520。償還が1年に集中する様子を、最後の1本だけ高い棒で表す。
  return {
    sun: [1090, 125, 40],
    body: hills(460) + ground(520) +
      blocks(70, 520, [[0, 70, 190], [80, 60, 140]], '#A3ADC4') +
      bank(280, 520, 0.85) +
      coins(500, 520, 5, 1) +
      bars(600, 520, 300, [0.3, 0.32, 0.3, 0.33, 0.31, 1.0], [C.navy, C.navy, C.navy, C.navy, C.navy, C.red], 260) +
      doc(960, 330, 0.8, 6, 5, [2]) + magnifier(1010, 300, 0.8) +
      flag('vn', 1090, 360, 0.8, (520 - 360) / 0.8),
  };
};
