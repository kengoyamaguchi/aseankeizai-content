module.exports = (L, a) => {
  const {C, g, hills, ground, floor, sea, clouds, skyline, blocks, flag, factory, pylon, wire, gasPlant, bolt, train, track, crane, cship, plane, parcel, car, charger, bank, bars, tag, coins, safe, arrow, doc, stamp, warn, magnifier, barrier, rack, phone, person, shop, palm, house} = L;
  return {
    sun: [1060, 130, 44],
    body: hills(470) + ground(480) + skyline('ph', 740, 480, 0.85, '#CBD5E1') +
      coins(130, 480, 3, 1.1) + coins(220, 480, 7, 1.1) + coins(310, 480, 13, 1.1) +
      doc(500, 330, 0.9, -5, 5, [2]) +
      g(0, 0, 1, '<rect x="0" y="582" width="1200" height="9" fill="#6B7280"/>') +
      g(420, 494, 1, '<rect x="0" y="0" width="250" height="76" rx="14" fill="#F8FAFC" stroke="#1F3A5F" stroke-width="4"/><rect x="258" y="0" width="250" height="76" rx="14" fill="#F8FAFC" stroke="#1F3A5F" stroke-width="4"/><rect x="0" y="50" width="250" height="10" fill="#1F3A5F"/><rect x="258" y="50" width="250" height="10" fill="#1F3A5F"/><rect x="20" y="14" width="60" height="28" rx="5" fill="#9CC3DC"/><rect x="95" y="14" width="60" height="28" rx="5" fill="#9CC3DC"/><rect x="170" y="14" width="60" height="28" rx="5" fill="#9CC3DC"/><rect x="278" y="14" width="60" height="28" rx="5" fill="#9CC3DC"/><rect x="353" y="14" width="60" height="28" rx="5" fill="#9CC3DC"/><rect x="428" y="14" width="60" height="28" rx="5" fill="#9CC3DC"/><circle cx="50" cy="78" r="10" fill="#334155"/><circle cx="200" cy="78" r="10" fill="#334155"/><circle cx="308" cy="78" r="10" fill="#334155"/><circle cx="458" cy="78" r="10" fill="#334155"/>') +
      flag('ph', 1100, 290, 0.8, 237),
  };
};
