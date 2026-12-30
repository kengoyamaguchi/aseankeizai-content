module.exports = (L, a) => {
  const {C, g} = L;
  const {sea, ground, hills, floor, clouds, skyline, blocks, bank, board, arrow, coins, bars, note, doc, gavel, stamp, phone, person, factory, parcel, magnifier, warn, env, tag, crane, plane, cship, train, track, palm, stall, shop, house, safe, tower, signal, flag, pylon, wire, bulb, chip, rack, gasPlant, barrier, route, car} = L;
  const ball = (x, y, c) => `<circle cx="${x}" cy="${y}" r="21" fill="${c}"/><circle cx="${x - 4}" cy="${y - 5}" r="9" fill="#F7F4EE" opacity="0.85"/>`;
  const drum = `<path d="M330 530 L372 440 L468 440 L510 530 Z" fill="${C.navy}"/><circle cx="420" cy="340" r="125" fill="#DCE8F0" stroke="${C.navy}" stroke-width="7"/>` + ball(360, 400, C.red) + ball(408, 418, C.gold) + ball(460, 408, C.teal) + ball(385, 355, C.blue) + ball(436, 366, C.red) + ball(485, 365, C.gold);
  const ui = [C.red, C.gold, C.teal, C.blue, C.navy, C.red].map((c, i) => `<circle cx="${-26 + (i % 3) * 26}" cy="${-60 + Math.floor(i / 3) * 30}" r="10" fill="${c}"/>`).join('') + `<rect x="-42" y="10" width="84" height="22" rx="8" fill="#E1E8F0"/><rect x="-42" y="46" width="84" height="26" rx="10" fill="${C.navy}"/>`;
  return { body: skyline('ph', 160, 530, 0.85, '#CBD5E1') + floor(530) + drum + route([[560, 340], [610, 290], [660, 330]], C.navy) + phone(750, 370, 1.35, ui) + rack(890, 530, 1.1) + flag('ph', 1080, 330, 1, 200) };
};
