module.exports = (L, a) => {
  const {C, g} = L;
  const {sea, ground, hills, floor, clouds, skyline, blocks, bank, board, arrow, coins, bars, note, doc, gavel, stamp, phone, person, factory, parcel, magnifier, warn, env, tag, crane, plane, cship, train, track, palm, stall, shop, house, safe, tower, signal, flag, pylon, wire, bulb, chip, rack, gasPlant, barrier, route, car} = L;
  const table = `<rect x="700" y="452" width="230" height="14" fill="#9E8562"/><rect x="720" y="466" width="12" height="64" fill="#9E8562"/><rect x="898" y="466" width="12" height="64" fill="#9E8562"/>`;
  return { body: skyline('th', 180, 530, 0.95, '#D8CBB0') + floor(530) + chip(400, 330, 1) + barrier(330, 470, 240) + table + person(670, 530, 1.2, C.navy) + person(960, 530, 1.2, C.red) + doc(815, 434, 0.6, 0, 4) + flag('th', 590, 250, 1, 280) + flag('us', 995, 250, 1, 280) + rack(1085, 530, 0.95) };
};
