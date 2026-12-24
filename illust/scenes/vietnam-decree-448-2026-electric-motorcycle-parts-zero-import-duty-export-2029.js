module.exports = (L, a) => {
  const {C, g, hills, ground, floor, sea, clouds, skyline, blocks, flag, factory, pylon, wire, gasPlant, bolt, train, track, crane, cship, plane, parcel, car, charger, bank, bars, tag, coins, safe, arrow, doc, stamp, warn, magnifier, barrier, rack, phone, person, shop, palm, house} = L;
  return {
    sun: [1060, 130, 44],
    body: hills(430) + sea(400, [[720, 440, 60], [950, 470, 70]]) + cship(850, 400, 0.85, 1) + ground(500) +
      factory(60, 500, 1.3, C.gold) + parcel(320, 472, 1, C.gold) + parcel(320, 414, 1, C.teal) +
      g(430, 440, 1.25, '<circle cx="34" cy="88" r="24" fill="none" stroke="#334155" stroke-width="9"/><circle cx="196" cy="88" r="24" fill="none" stroke="#334155" stroke-width="9"/><path d="M34 88 L60 46 L126 46 L142 74 L166 74 L182 14" fill="none" stroke="#1F7A6D" stroke-width="16" stroke-linejoin="round" stroke-linecap="round"/><rect x="48" y="28" width="76" height="14" rx="7" fill="#334155"/><path d="M182 14 L160 6" stroke="#334155" stroke-width="8" stroke-linecap="round"/><path d="M182 24 L196 88" stroke="#94A3B8" stroke-width="8"/><rect x="82" y="58" width="42" height="28" rx="4" fill="#D4A53A"/>') +
      flag('vn', 1090, 300, 0.8, 250),
  };
};
