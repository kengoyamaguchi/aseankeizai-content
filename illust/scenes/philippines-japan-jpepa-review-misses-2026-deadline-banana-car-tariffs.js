module.exports = (L, a) => {
  const {C, g, hills, ground, floor, sea, clouds, skyline, blocks, flag, factory, pylon, bolt, train, track, crane, cship, plane, parcel, car, charger, bank, bars, tag, coins, safe, arrow, doc, stamp, warn, magnifier, barrier, rack, phone, signal, tower, person, stall, shop, palm, house, flng} = L;
  return {
    sun: [1060, 140, 44],
    body: hills(480) + ground(500) + palm(130, 500, 1.2) + parcel(290, 472, 1, C.gold) + parcel(380, 472, 1, C.gold) +
      arrow(520, 240, 0.7, 'right', C.green) + arrow(640, 240, 0.7, 'left', C.navy) + doc(580, 473, 0.9, 0, 5, [2]) +
      car(820, 500, 1, C.red) + flag('ph', 1090, 300, 0.8, 250),
  };
};
