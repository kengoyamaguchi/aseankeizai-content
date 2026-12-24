module.exports = (L, a) => {
  const {C, g, hills, ground, floor, sea, clouds, skyline, blocks, flag, factory, pylon, wire, gasPlant, bolt, train, track, crane, cship, plane, parcel, car, charger, bank, bars, tag, coins, safe, arrow, doc, stamp, warn, magnifier, barrier, rack, phone, person, shop, palm, house} = L;
  return {
    sun: [1060, 140, 44],
    body: hills(480) + ground(490) + skyline('th', 900, 490, 0.8, '#CBD5E1') +
      factory(70, 490, 1.4, C.gold) +
      bars(380, 490, 160, [0.86, 0.94], [C.gray, C.navy], 200) +
      car(260, 590, 0.95, C.blue) + car(560, 590, 0.95, C.red) + car(860, 590, 0.95, C.teal, true) +
      flag('th', 1100, 300, 0.8, 237),
  };
};
