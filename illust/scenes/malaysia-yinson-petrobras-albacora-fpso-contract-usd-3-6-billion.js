module.exports = (L, a) => {
  const {C, g, hills, ground, floor, sea, clouds, skyline, blocks, flag, factory, pylon, bolt, train, track, crane, cship, plane, parcel, car, charger, bank, bars, tag, coins, safe, arrow, doc, stamp, warn, magnifier, barrier, rack, phone, signal, tower, person, stall, shop, palm, house, flng} = L;
  return {
    sun: [1060, 140, 44],
    body: clouds([[700, 150, 1]]) + sea(440, [[80, 540, 90], [520, 590, 110], [980, 560, 90]]) +
      flng(330, 440, 1.5) + L.lng(60, 560, 0.7) + cship(1060, 540, 0.4, -1),
  };
};
