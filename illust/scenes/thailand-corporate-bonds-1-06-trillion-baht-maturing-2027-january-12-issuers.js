module.exports = (L, a) => {
  const {C, g} = L;
  const {sea, ground, hills, floor, clouds, skyline, blocks, bank, board, arrow, coins, bars, note, doc, gavel, stamp, phone, person, factory, parcel, magnifier, warn, env, tag, crane, plane, cship, train, track, palm, stall, shop, house, safe, tower, signal, flag} = L;
  return { body: skyline('th', 180, 530, 0.95, '#CBD5E1') + floor(530) + doc(360, 505, 0.85, -6, 5) + doc(480, 505, 0.85, 5, 5) + stamp(515, 440, 0.7) + bars(610, 526, 260, [0.88, 1, 0.63, 0.57], [C.navy, C.red, C.blue, C.blue], 260) + coins(950, 520, 7, 1.1) + flag('th', 1070, 330, 1, 200) };
};
