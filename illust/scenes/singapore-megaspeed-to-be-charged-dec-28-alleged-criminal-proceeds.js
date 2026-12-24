module.exports = (L, a) => {
  const {C, g, hills, ground, floor, sea, clouds, skyline, blocks, flag, factory, pylon, bolt, train, track, crane, cship, plane, parcel, car, charger, bank, bars, tag, coins, safe, arrow, doc, stamp, warn, magnifier, barrier, rack, phone, signal, tower, person, stall, shop, palm, house, flng} = L;
  return {
    sun: [1060, 140, 44],
    body: hills(480) + ground(500) + rack(110, 500, 1.1) + parcel(290, 472, 1, C.gold) + parcel(380, 472, 1, C.teal) +
      doc(530, 330, 1.1, -4, 6, [2]) + bank(800, 500, 1.1) +
      flag('sg', 1090, 300, 0.8, 250),
  };
};
