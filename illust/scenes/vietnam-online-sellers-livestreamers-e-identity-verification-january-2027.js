module.exports = (L, a) => {
  const {C, g} = L;
  const {sea, ground, hills, floor, clouds, skyline, blocks, bank, board, arrow, coins, bars, note, doc, gavel, stamp, phone, person, factory, parcel, magnifier, warn, env, tag, crane, plane, cship, train, track, palm, stall, shop, house, safe, tower, signal, flag, pylon, wire, bulb, chip, rack, gasPlant, barrier, route, car} = L;
  const ui = `<rect x="-42" y="-88" width="84" height="100" rx="8" fill="${C.gold}"/><circle cx="0" cy="-52" r="16" fill="${C.navy}"/><path d="M-30 12 C-30 -28 30 -28 30 12 Z" fill="${C.navy}"/><rect x="-42" y="24" width="84" height="16" rx="8" fill="#E1E8F0"/><rect x="-42" y="50" width="84" height="24" rx="10" fill="${C.red}"/>`;
  const ok = g(800, 210, 1, `<circle cx="0" cy="0" r="52" fill="${C.teal}"/><path d="M-24 0 L-6 20 L28 -18" stroke="#F7F4EE" stroke-width="11" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`);
  return { body: skyline('vn', 165, 530, 0.95, '#CBD5E1') + floor(530) + person(330, 530, 1.25, C.red) + phone(500, 360, 1.4, ui) + shop(700, 530, 1.6, C.blue) + ok + parcel(920, 502, 1, C.gold) + parcel(985, 502, 0.9, '#C9A070') + flag('vn', 1080, 330, 1, 200) };
};
