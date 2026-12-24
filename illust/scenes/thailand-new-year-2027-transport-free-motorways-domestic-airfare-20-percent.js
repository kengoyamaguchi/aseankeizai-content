module.exports = (L, a) => {
  const {C, g, hills, ground, floor, sea, clouds, skyline, blocks, flag, factory, pylon, bolt, train, track, crane, cship, plane, parcel, car, charger, bank, bars, tag, coins, safe, arrow, doc, stamp, warn, magnifier, barrier, rack, phone, signal, tower, person, stall, shop, palm, house, flng} = L;
  return {
    sun: [1060, 140, 44],
    body: hills(480) + ground(500) + plane(620, 200, 1.1) + skyline('th', 150, 500, 1) +
      car(430, 500, 1, C.red) + car(680, 500, 1, C.teal) + car(930, 500, 1, C.gold) +
      flag('th', 1090, 300, 0.8, 250),
  };
};
