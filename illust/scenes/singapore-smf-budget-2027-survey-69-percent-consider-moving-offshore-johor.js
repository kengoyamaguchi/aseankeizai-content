module.exports = (L, a) => {
  const {C, hills, ground, skyline, factory, route, coins, person, doc} = L;
  // 地面 y=520。シンガポールの工場から、国外の工場へ移る流れ（点線）。コスト（硬貨）と調査票。
  return {
    sun: [1080, 130, 46],
    body: hills(450) + skyline('sg', 120, 520, 0.8, '#D6C9B0') + ground(520) +
      factory(110, 520, 1.15, C.gold) +
      route([[380, 380], [600, 250], [820, 380]], C.red, true) +
      factory(840, 520, 1.0, C.gold) +
      coins(470, 520, 4, 1.0) +
      person(600, 520, 1, C.navy) +
      doc(700, 500, 0.7, -5, 5, [1, 3]),
  };
};
