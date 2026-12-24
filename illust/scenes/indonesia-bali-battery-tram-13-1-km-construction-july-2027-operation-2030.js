module.exports = (L, a) => {
  const {C, g, hills, ground, floor, sea, clouds, skyline, blocks, flag, factory, pylon, wire, gasPlant, bolt, train, track, crane, cship, plane, parcel, car, charger, bank, bars, tag, coins, safe, arrow, doc, stamp, warn, magnifier, barrier, rack, phone, person, shop, palm, house} = L;
  return {
    sun: [1050, 130, 50],
    body: clouds([[700, 130, 0.8]]) + hills(470) + ground(480) + palm(130, 480, 1) + palm(1010, 480, 0.95) +
      blocks(760, 480, [[0, 70, 90], [80, 80, 130]], '#94A3B8') +
      plane(560, 190, 0.8) +
      g(0, 0, 1, '<rect x="0" y="540" width="1200" height="10" fill="#6B7280"/>') +
      g(280, 420, 1, '<rect x="0" y="0" width="420" height="104" rx="22" fill="#F8FAFC" stroke="#1F3A5F" stroke-width="5"/><rect x="0" y="66" width="420" height="16" fill="#C0392B"/><rect x="24" y="18" width="66" height="38" rx="6" fill="#9CC3DC"/><rect x="104" y="18" width="66" height="38" rx="6" fill="#9CC3DC"/><rect x="184" y="18" width="52" height="60" rx="4" fill="#CBD5E1"/><rect x="250" y="18" width="66" height="38" rx="6" fill="#9CC3DC"/><rect x="330" y="18" width="66" height="38" rx="6" fill="#9CC3DC"/><circle cx="80" cy="108" r="13" fill="#334155"/><circle cx="140" cy="108" r="13" fill="#334155"/><circle cx="290" cy="108" r="13" fill="#334155"/><circle cx="350" cy="108" r="13" fill="#334155"/>') +
      flag('id', 1110, 290, 0.75, 253),
  };
};
