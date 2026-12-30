module.exports = (L, a) => {
  const {C, g} = L;
  const {sea, ground, hills, floor, clouds, skyline, blocks, bank, board, arrow, coins, bars, note, doc, gavel, stamp, phone, person, factory, parcel, magnifier, warn, env, tag, crane, plane, cship, train, track, palm, stall, shop, house, safe, tower, signal, flag, pylon, wire, bulb, chip, rack, gasPlant, barrier, route, car} = L;
  const ui = `<rect x="-42" y="-88" width="84" height="70" rx="8" fill="${C.blue}"/><path d="M-12 -72 L20 -53 L-12 -34 Z" fill="#F7F4EE"/><circle cx="-22" cy="12" r="14" fill="${C.gold}"/><circle cx="22" cy="12" r="14" fill="${C.teal}"/><circle cx="-22" cy="54" r="14" fill="${C.red}"/><circle cx="22" cy="54" r="14" fill="#A3ADC4"/>`;
  const shield = g(700, 330, 1.1, `<path d="M0 -110 L84 -78 C88 10 58 72 0 104 C-58 72 -88 10 -84 -78 Z" fill="${C.teal}"/><path d="M0 -92 L68 -66 C70 8 48 60 0 86 Z" fill="#F7F4EE" opacity="0.18"/><path d="M-36 -4 L-10 26 L42 -36" stroke="#F7F4EE" stroke-width="16" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`);
  return { body: skyline('id', 165, 530, 0.95, '#CBD5E1') + floor(530) + phone(440, 350, 1.5, ui) + shield + person(580, 530, 0.72, C.gold) + person(860, 530, 0.72, C.red) + person(925, 530, 1.2, C.navy) + flag('id', 1080, 330, 1, 200) };
};
