module.exports = (L, a) => {
  const {C, hills, ground, crane, parcel, route, doc, flag} = L;
  return {
    sun: [1100, 125, 40],
    body: hills(450) + ground(500) +
      crane(200, 500, 1.3, C.navy) +
      parcel(380, 472, 1, '#C9A46A') + parcel(470, 472, 1, '#B98F55') +
      route([[420, 380], [640, 170], [900, 270]], C.gold, true) +
      doc(690, 470, 0.85, -4, 5, [1, 3]) +
      flag('vn', 900, 300, 0.9, 222) + flag('us', 1010, 300, 0.9, 222),
  };
};
