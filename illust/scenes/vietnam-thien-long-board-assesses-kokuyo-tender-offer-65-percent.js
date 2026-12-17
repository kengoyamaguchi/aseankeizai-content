module.exports = (L, a) => {
  const {C, hills, ground, skyline, shop, doc, bars, arrow, person} = L;
  // 地面 y=540。棒は買い付け前(46.82%)→成立後(65.01%)で増える
  return {
    sun: [1090, 130, 44],
    body: hills(470) + ground(540) +
      skyline('vn', 1000, 540, 0.65) +
      shop(90, 540, 1.0, C.teal) +
      doc(360, 520, 0.9, -4, 5, [1]) +
      bars(560, 540, 150, [0.72, 1], [C.gray, C.teal], 200) +
      arrow(650, 290, 0.5, 'up', C.teal) +
      person(820, 540, 0.95, C.navy),
  };
};
