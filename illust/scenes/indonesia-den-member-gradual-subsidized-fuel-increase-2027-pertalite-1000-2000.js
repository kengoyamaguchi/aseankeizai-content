module.exports = (L, a) => {
  const {C, g, hills, ground, floor, sea, clouds, skyline, blocks, flag, factory, pylon, wire, gasPlant, bolt, train, track, crane, cship, plane, parcel, car, charger, bank, bars, tag, coins, safe, arrow, doc, stamp, warn, magnifier, barrier, rack, phone, person, shop, palm, house} = L;
  return {
    sun: [1060, 130, 44],
    body: hills(480) + ground(500) + skyline('id', 880, 500, 0.8, '#CBD5E1') +
      L.pump(170, 500, 1.15) + car(400, 580, 1.05, C.blue) +
      bars(590, 500, 200, [0.5, 0.58, 0.66], [C.gray, C.gold, C.red], 240) +
      coins(640, 590, 5, 1.1) + coins(720, 590, 7, 1.1) +
      flag('id', 1100, 300, 0.8, 250),
  };
};
