module.exports = (L, a) => {
  const {C, g, hills, ground, floor, sea, clouds, skyline, blocks, flag, factory, pylon, bolt, train, track, crane, cship, plane, parcel, car, charger, bank, bars, tag, coins, safe, arrow, doc, stamp, warn, magnifier, barrier, rack, phone, signal, tower, person, stall, shop, palm, house, flng} = L;
  return {
    sun: [1060, 140, 44],
    body: hills(480) + ground(500) + factory(80, 500, 1.2) + car(420, 500, 1, C.teal, true) + charger(610, 500, 1) +
      doc(760, 330, 1.1, -4, 6, [1, 3]) + stamp(860, 390, 1) + coins(960, 500, 6, 1.1) +
      flag('ph', 1090, 300, 0.8, 250),
  };
};
