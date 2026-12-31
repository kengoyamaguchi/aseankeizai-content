module.exports = (L, a) => {
  const {C, g, floor, ground, hills, skyline, blocks, house, person, coins, plane, palm, flag, doc, stamp, bank, board, arrow, car, phone, signal, factory, cship, sea, shop, stall, magnifier, bulb, bars, safe, parcel, tag, bell, route, crane, track, lng, gasPlant, bess, pylon, wire, note, env, warn, tower, candles, solar, turbine} = L;
  return { body: skyline('sg', 990, 530, 0.85, '#C5D0D8') + floor(530) + bank(220, 530, 1.3) + phone(520, 360, 1.5, '<rect x="-30" y="-20" width="60" height="50" rx="8" fill="#D9A441"/><path d="M-18 -20 V-42 C-18 -66 18 -66 18 -42 V-36" fill="none" stroke="#1F3350" stroke-width="8"/>') + warn(690, 260, 0.9) + safe(800, 550, 1) + person(960, 580, 1.1, C.navy) + flag('sg', 1090, 340, 1, 190) };
};
