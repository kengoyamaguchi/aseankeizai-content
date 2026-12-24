module.exports = (L, a) => {
  const {C, g, hills, ground, floor, sea, clouds, skyline, blocks, flag, factory, pylon, wire, gasPlant, bolt, train, track, crane, cship, plane, parcel, car, charger, bank, bars, tag, coins, safe, arrow, doc, stamp, warn, magnifier, barrier, rack, phone, person, shop, palm, house} = L;
  return {
    sun: [1060, 140, 44],
    body: hills(490) + ground(500) + skyline('my', 860, 500, 0.95, '#CBD5E1') +
      bank(210, 500, 1.15) +
      person(450, 500, 1, C.navy) + person(530, 500, 1, C.teal) + person(610, 500, 1, C.red) + person(690, 500, 1, C.gold) +
      doc(570, 310, 0.7, -5, 4, [1]) + stamp(680, 300, 0.8) +
      flag('my', 1090, 300, 0.8, 250),
  };
};
