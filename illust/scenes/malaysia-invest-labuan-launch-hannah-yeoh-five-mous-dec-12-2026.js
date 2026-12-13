module.exports = (L, a) => {
  const {C, skyline, palm, doc, stamp, person, flag, clouds, ground, hills} = L;
  return {
    sun: [1080, 120, 40],
    body: hills(430) + ground(520) + clouds([[640, 140, 0.9]]) +
      skyline('my', 800, 520, 0.7, '#CBD5E1') +
      palm(150, 520, 1.0) + doc(420, 470, 0.6, -6, 4) + stamp(500, 330, 0.6) +
      person(600, 520, 0.9, C.navy) + person(670, 520, 0.9, C.gold) +
      flag('my', 1040, 330, 0.9, 211),
  };
};
