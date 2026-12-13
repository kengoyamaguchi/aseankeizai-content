// STIの急落：銀行の建物、下がる棒グラフ、下向き矢印、マリーナ地区
module.exports = (L, a) => {
  const {C, floor, skyline, bank, bars, arrow, flag} = L;
  return {
    sun: [1090, 110, 40],
    body: skyline('sg', 940, 530, 1.0, '#CBD5E1') + floor(530) +
      bank(190, 545, 1.15) +
      flag('sg', 385, 300, 0.8, 288) +
      bars(480, 530, 220, [0.95, 0.8, 0.62, 0.45, 0.3], [C.navy, C.navy, C.navy, C.blue, C.red], 330) +
      arrow(820, 220, 0.7, 'down', C.red),
  };
};
