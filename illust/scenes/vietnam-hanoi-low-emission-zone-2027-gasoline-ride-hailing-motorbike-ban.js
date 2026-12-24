module.exports = (L, a) => {
  const {C, g, hills, ground, floor, sea, clouds, skyline, blocks, flag, factory, pylon, bolt, train, track, crane, cship, plane, parcel, car, charger, bank, bars, tag, coins, safe, arrow, doc, stamp, warn, magnifier, barrier, rack, phone, signal, tower, person, stall, shop, palm, house, flng} = L;
  return {
    sun: [1060, 140, 44],
    body: hills(480) + ground(500) + skyline('vn', 560, 500, 1) +
      car(150, 500, 1, C.gray) + barrier(310, 440, 170) +
      car(780, 500, 1, C.teal, true) + charger(990, 500, 1) +
      flag('vn', 1080, 300, 0.8, 250),
  };
};
