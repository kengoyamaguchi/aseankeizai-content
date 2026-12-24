module.exports = (L, a) => {
  const {C, g, hills, ground, floor, sea, clouds, skyline, blocks, flag, factory, pylon, wire, gasPlant, bolt, train, track, crane, cship, plane, parcel, car, charger, bank, bars, tag, coins, safe, arrow, doc, stamp, warn, magnifier, barrier, rack, phone, person, shop, palm, house} = L;
  return {
    sun: [1060, 130, 44],
    body: hills(480) + ground(500) +
      gasPlant(70, 500, 1.3) + pylon(330, 500, 1.05) + pylon(560, 500, 1.05) + wire([330, 300], [560, 300], 26) +
      factory(690, 500, 1.35, C.gold) +
      coins(430, 590, 7, 1.1) + coins(510, 590, 5, 1.1) + bolt(800, 220, 0.8, true) +
      flag('th', 1090, 300, 0.8, 250),
  };
};
