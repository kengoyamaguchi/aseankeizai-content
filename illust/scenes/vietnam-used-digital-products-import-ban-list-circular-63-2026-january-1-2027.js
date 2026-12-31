module.exports = (L, a) => {
  const {C, g, floor, ground, hills, sea, skyline, blocks, house, person, coins, plane, palm, flag, doc, stamp, bank, board, arrow, car, phone, signal, factory, cship, shop, stall, magnifier, bulb, bars, safe, parcel, tag, route, crane, track, train, solar, pump, gavel, warn, rack, sprout, clouds, barrier, env, turbine, pylon, wire, gasPlant} = L;
  return { body: skyline('vn', 900, 530, 0.85, '#C3CEDA') + floor(530) + parcel(120, 580, 1.3) + phone(330, 440, 1, '<rect x="-40" y="-80" width="80" height="150" rx="6" fill="#5E6B78"/><path d="M-30 -60 L4 -20 L-10 10 L26 56" stroke="#E6F0F5" stroke-width="5" fill="none"/>') + barrier(450, 505, 240) + doc(740, 440, 1, 4, 5, [1, 3]) + flag('vn', 1090, 330, 1, 200) };
};
