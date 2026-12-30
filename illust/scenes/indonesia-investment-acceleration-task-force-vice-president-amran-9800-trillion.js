module.exports = (L, a) => {
  const {C, g} = L;
  const {sea, ground, hills, floor, clouds, skyline, blocks, bank, board, arrow, coins, bars, note, doc, gavel, stamp, phone, person, factory, parcel, magnifier, warn, env, tag, crane, plane, cship, train, track, palm, stall, shop, house, safe, tower, signal, flag, pylon, wire, bulb, chip, rack, gasPlant, barrier, route, car} = L;
  const pile = [0, 1, 2, 3, 4, 5].map(i => `<rect x="${430 + (i % 2) * 6}" y="${506 - i * 24}" width="150" height="22" rx="3" fill="${[C.gold, '#F7F4EE'][i % 2]}" stroke="${C.navy}" stroke-width="2"/>`).join('');
  return { body: skyline('id', 170, 530, 0.95, '#CBD5E1') + floor(530) + pile + person(310, 530, 1.15, C.navy) + person(380, 530, 1.15, C.red) + arrow(660, 440, 0.9, 'right', C.teal) + factory(760, 530, 1.35) + coins(1010, 530, 6, 1) + flag('id', 1090, 330, 1, 200) };
};
