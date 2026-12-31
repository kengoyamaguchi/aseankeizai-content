module.exports = (L, a) => {
  const {C, g, floor, ground, hills, skyline, blocks, house, person, coins, plane, palm, flag, doc, stamp, bank, board, arrow, car, phone, signal, factory, cship, sea, shop, stall, magnifier, bulb, bars, safe, parcel, tag, bell, route, crane, track, lng, gasPlant, bess, pylon, wire, note, env, warn, tower, candles, solar, turbine} = L;
  return { body: skyline('ph', 930, 530, 0.9, '#CBD5E1') + floor(530) + bank(230, 530, 1.35) + bell(560, 260, 1.1) + phone(560, 440, 0.85, '<circle cx="0" cy="-20" r="32" fill="#D9A441"/><rect x="-34" y="34" width="68" height="14" rx="7" fill="#2F6F6B"/>') + coins(730, 575, 6, 1.2) + coins(830, 575, 11, 1.2) + person(960, 580, 1.1, C.navy) + flag('ph', 1090, 340, 1, 190) };
};
