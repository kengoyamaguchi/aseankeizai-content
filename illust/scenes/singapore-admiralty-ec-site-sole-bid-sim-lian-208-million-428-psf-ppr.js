module.exports = (L, a) => {
  const {C, hills, ground, skyline, blocks, house, doc, arrow, crane} = L;
  return {
    sun: [1090, 130, 44],
    body: hills(520) + ground(520) + skyline('sg', 900, 520, 0.85, '#CBD5E1') +
      blocks(80, 520, [[0, 90, 220], [100, 80, 170]], C.navy) +
      crane(360, 520, 0.8, C.gold) +
      house(580, 520, 1.0, true) +
      doc(700, 280, 0.8, -6, 4, [1]) +
      arrow(560, 300, 0.6, 'down', C.red),
  };
};
