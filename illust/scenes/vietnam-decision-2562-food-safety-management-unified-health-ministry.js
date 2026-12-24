module.exports = (L, a) => {
  const {C, g, hills, ground, floor, sea, clouds, skyline, blocks, flag, factory, pylon, bolt, train, track, crane, cship, plane, parcel, car, charger, bank, bars, tag, coins, safe, arrow, doc, stamp, warn, magnifier, barrier, rack, phone, signal, tower, person, stall, shop, palm, house, flng} = L;
  return {
    sun: [1060, 140, 44],
    body: hills(480) + ground(500) + stall(200, 500, 1.1, C.red) +
      doc(480, 330, 1.2, -4, 6, [1, 3]) + stamp(610, 400, 1) +
      bank(860, 500, 1.1) + flag('vn', 1080, 300, 0.8, 250),
  };
};
