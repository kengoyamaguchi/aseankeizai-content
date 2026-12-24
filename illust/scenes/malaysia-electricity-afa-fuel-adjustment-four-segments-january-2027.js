module.exports = (L, a) => {
  const {C, g, hills, ground, floor, sea, clouds, skyline, blocks, flag, factory, pylon, bolt, train, track, crane, cship, plane, parcel, car, charger, bank, bars, tag, coins, safe, arrow, doc, stamp, warn, magnifier, barrier, rack, phone, signal, tower, person, stall, shop, palm, house, flng} = L;
  return {
    sun: [1060, 140, 44],
    body: hills(480) + ground(500) + pylon(130, 500, 1.2) + house(320, 500, 1.1, true) +
      shop(440, 500, 1, C.teal) + factory(620, 500, 1.2) + bars(870, 500, 170, [0.6, 0.6, 0.6, 0.6], [C.teal, C.gold, C.blue, C.navy], 200) +
      flag('my', 1090, 300, 0.8, 250),
  };
};
