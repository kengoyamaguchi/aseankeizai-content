module.exports = (L, a) => {
  const {C, g, hills, ground, floor, sea, clouds, skyline, blocks, flag, factory, pylon, bolt, train, track, crane, cship, plane, parcel, car, charger, bank, bars, tag, coins, safe, arrow, doc, stamp, warn, magnifier, barrier, rack, phone, signal, tower, person, stall, shop, palm, house, flng} = L;
  return {
    sun: [1060, 140, 44],
    body: hills(480) + ground(500) + rack(130, 500, 1.1) + rack(250, 500, 1.1) + warn(440, 360, 1) +
      person(600, 500, 1.1, C.teal) + person(680, 500, 1.1, C.gold) + person(760, 500, 1.1, C.blue) + magnifier(920, 370, 1) +
      flag('sg', 1090, 300, 0.8, 250),
  };
};
