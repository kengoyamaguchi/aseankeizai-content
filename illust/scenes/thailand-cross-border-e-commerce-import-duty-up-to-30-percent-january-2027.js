module.exports = (L, a) => {
  const {C, g, hills, ground, floor, sea, clouds, skyline, blocks, flag, factory, pylon, bolt, train, track, crane, cship, plane, parcel, car, charger, bank, bars, tag, coins, safe, arrow, doc, stamp, warn, magnifier, barrier, rack, phone, signal, tower, person, stall, shop, palm, house, flng} = L;
  return {
    sun: [1060, 140, 44],
    body: hills(480) + ground(500) + parcel(120, 472, 1, C.gold) + parcel(220, 472, 1, C.teal) +
      phone(370, 380, 1, '') + barrier(490, 440, 170) + tag(800, 330, 1.1, 8) +
      coins(880, 500, 5, 1) + flag('th', 1090, 300, 0.8, 250),
  };
};
