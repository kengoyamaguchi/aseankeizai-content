module.exports = (L, a) => {
  const {C, g, hills, ground, floor, sea, clouds, skyline, blocks, flag, factory, pylon, wire, gasPlant, bolt, train, track, crane, cship, plane, parcel, car, charger, bank, bars, tag, coins, safe, arrow, doc, stamp, warn, magnifier, barrier, rack, phone, person, shop, palm, house} = L;
  return {
    sun: [1060, 130, 44],
    body: floor(510) + skyline('sg', 760, 510, 0.85, '#D8DEE6') +
      rack(110, 510, 1.2) + rack(230, 510, 1.2) +
      g(400, 270, 1, '<rect x="0" y="0" width="230" height="146" rx="16" fill="#F8FAFC" stroke="#1F3A5F" stroke-width="5"/><circle cx="58" cy="54" r="22" fill="#94A3B8"/><path d="M22 116 Q58 72 94 116 Z" fill="#94A3B8"/><rect x="116" y="40" width="92" height="10" rx="5" fill="#CBD5E1"/><rect x="116" y="64" width="72" height="10" rx="5" fill="#CBD5E1"/><rect x="116" y="88" width="84" height="10" rx="5" fill="#CBD5E1"/>') +
      magnifier(660, 420, 0.95) + warn(610, 240, 0.65) +
      person(880, 610, 1, C.navy) +
      flag('sg', 1100, 310, 0.8, 250),
  };
};
