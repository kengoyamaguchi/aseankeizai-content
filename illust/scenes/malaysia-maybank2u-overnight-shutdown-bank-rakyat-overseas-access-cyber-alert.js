module.exports = (L, a) => {
  const {C, g, hills, ground, floor, sea, clouds, skyline, blocks, flag, factory, pylon, wire, gasPlant, bolt, train, track, crane, cship, plane, parcel, car, charger, bank, bars, tag, coins, safe, arrow, doc, stamp, warn, magnifier, barrier, rack, phone, person, shop, palm, house} = L;
  return {
    top: '#1E2F4A', bot: '#4B6485',
    body: g(0, 0, 1, '<circle cx="1050" cy="130" r="46" fill="#F4E3B2"/><circle cx="1070" cy="116" r="40" fill="#263A58"/><circle cx="640" cy="130" r="3" fill="#F8FAFC"/><circle cx="780" cy="90" r="3" fill="#F8FAFC"/><circle cx="880" cy="170" r="3" fill="#F8FAFC"/>') +
      ground(510, '#5B6B7F') + skyline('my', 890, 510, 0.8, '#7E93AF') +
      bank(210, 510, 1.15) + barrier(400, 510, 170) +
      phone(690, 380, 1.05, '') + warn(530, 290, 0.8) +
      flag('my', 1100, 310, 0.8, 250),
  };
};
