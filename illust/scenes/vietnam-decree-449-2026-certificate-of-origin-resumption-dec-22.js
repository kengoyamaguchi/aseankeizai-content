module.exports = (L, a) => {
  const {C, g, hills, ground, floor, sea, clouds, skyline, blocks, flag, factory, pylon, wire, gasPlant, bolt, train, track, crane, cship, plane, parcel, car, charger, bank, bars, tag, coins, safe, arrow, doc, stamp, warn, magnifier, barrier, rack, phone, person, shop, palm, house} = L;
  return {
    sun: [1060, 140, 44],
    body: hills(480) + ground(500) +
      crane(150, 500, 1.6, C.gold) + parcel(300, 472, 1, C.gold) + parcel(390, 472, 1, C.teal) +
      doc(600, 360, 1.3, -4, 6, [1, 3]) + stamp(710, 400, 1.1) +
      parcel(850, 472, 1, C.red) + arrow(940, 380, 0.7, 'right', C.green) +
      flag('vn', 1090, 300, 0.8, 250),
  };
};
