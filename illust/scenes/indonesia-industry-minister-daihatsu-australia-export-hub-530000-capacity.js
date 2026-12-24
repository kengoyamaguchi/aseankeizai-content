module.exports = (L, a) => {
  const {C, g, hills, ground, floor, sea, clouds, skyline, blocks, flag, factory, pylon, bolt, train, track, crane, cship, plane, parcel, car, charger, bank, bars, tag, coins, safe, arrow, doc, stamp, warn, magnifier, barrier, rack, phone, signal, tower, person, stall, shop, palm, house, flng} = L;
  return {
    sun: [1060, 140, 44],
    body: hills(480) + ground(500) + factory(80, 500, 1.2) +
      car(400, 500, 1, C.red) + car(640, 500, 1, C.teal) +
      arrow(760, 300, 0.8, 'right', C.green) + crane(920, 500, 1.3, C.gold) +
      flag('id', 1100, 300, 0.8, 250),
  };
};
