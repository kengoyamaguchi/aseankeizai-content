module.exports = (L, a) => {
  const {C, g, hills, ground, floor, sea, clouds, skyline, blocks, flag, factory, pylon, bolt, train, track, crane, cship, plane, parcel, car, charger, bank, bars, tag, coins, safe, arrow, doc, stamp, warn, magnifier, barrier, rack, phone, signal, tower, person, stall, shop, palm, house, flng} = L;
  return {
    sun: [1060, 140, 44],
    body: hills(480) + ground(500) + tower(180, 500, 1.2) +
      phone(420, 380, 1, '') + signal(330, 260, 40, C.teal) +
      coins(660, 500, 4, 1) + doc(800, 340, 1.1, 4, 5, [1]) +
      flag('id', 1080, 300, 0.8, 250),
  };
};
