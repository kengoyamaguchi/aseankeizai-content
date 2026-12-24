module.exports = (L, a) => {
  const {C, g, hills, ground, floor, sea, clouds, skyline, blocks, flag, factory, pylon, wire, gasPlant, bolt, train, track, crane, cship, plane, parcel, car, charger, bank, bars, tag, coins, safe, arrow, doc, stamp, warn, magnifier, barrier, rack, phone, person, shop, palm, house} = L;
  return {
    sun: [1060, 130, 44],
    body: hills(480) + ground(500) +
      gasPlant(70, 500, 1.5) + gasPlant(280, 500, 1.2) + pylon(530, 500, 1.05) +
      factory(640, 500, 1.2, C.green) +
      g(870, 452, 1, '<path d="M0 48 Q14 8 40 20 Q62 -14 88 14 Q122 6 134 48 Z" fill="#8A7A5C"/><rect x="28" y="28" width="22" height="14" fill="#5E8C7A"/><rect x="72" y="22" width="24" height="16" fill="#B5563F"/>') +
      doc(480, 250, 0.55, -5, 4, [1]) +
      flag('ph', 1090, 300, 0.8, 250),
  };
};
