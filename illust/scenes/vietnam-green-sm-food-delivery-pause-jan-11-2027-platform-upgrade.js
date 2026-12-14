module.exports = (L, a) => {
  const {C, hills, ground, blocks, shop, stall, person, parcel, phone, barrier, flag} = L;
  return {
    sun: [1080, 130, 44],
    body: hills(450) + ground(500) +
      blocks(560, 500, [[0, 90, 180], [100, 80, 140], [190, 100, 210]], '#C5CDDB') +
      shop(120, 500, 1.1, C.red) + stall(360, 500, 1.0, C.gold) +
      person(470, 500, 1.0, C.navy) + parcel(520, 500, 0.8) +
      barrier(860, 500, 160) +
      flag('vn', 1070, 330, 0.9, 189),
  };
};
