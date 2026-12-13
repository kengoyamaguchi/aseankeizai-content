module.exports = (L, a) => {
  const {C, skyline, bank, doc, arrow, coins, person, flag, clouds, ground, hills} = L;
  return {
    sun: [1080, 120, 40],
    body: hills(430) + ground(520) + clouds([[640, 140, 0.9]]) +
      skyline('vn', 700, 520, 0.7, '#CBD5E1') +
      bank(300, 520, 1.0) + doc(560, 470, 0.6, 0, 4) + arrow(690, 410, 0.7, 'right', C.gold) +
      coins(800, 520, 5, 1) + person(900, 520, 0.8, C.navy) +
      flag('vn', 1040, 330, 0.9, 211),
  };
};
