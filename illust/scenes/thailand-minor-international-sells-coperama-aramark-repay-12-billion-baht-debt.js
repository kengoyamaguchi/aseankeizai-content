module.exports = (L, a) => {
  const {C, hills, ground, blocks, parcel, route, coins, doc, stamp, flag} = L;
  return {
    sun: [1110, 130, 40],
    body: hills(450, '#C9BFA8') + ground(500, '#D8C9A6') +
      blocks(70, 500, [[0, 120, 230, C.navy], [130, 90, 160, C.blue]], C.navy) +
      parcel(400, 472, 1, C.gold) + parcel(490, 472, 1, C.gold) +
      route([[540, 400], [640, 330], [740, 400]], C.red, true) +
      coins(800, 500, 5, 1) + doc(930, 380, 0.8, -6, 5, [1]) + stamp(980, 420, 0.8) +
      flag('th', 1060, 300, 0.8, 250),
  };
};
