module.exports = (L, a) => {
  const {C, g, floor, ground, hills, skyline, blocks, house, person, coins, plane, palm, flag, doc, stamp, bank, board, arrow, car, phone, signal, factory, cship, sea, shop, stall, magnifier, bulb, bars, safe, parcel, tag, bell, route} = L;
  return { body: skyline('vn', 1010, 530, 0.9, '#CBD5E1') + floor(530) + bank(220, 530, 1.05) + bank(690, 530, 1.5) + route([[330, 280], [430, 170], [540, 250]], C.navy, true) + bell(960, 280, 0.8) + person(400, 570, 1, C.navy) + person(460, 570, 1, C.teal) + flag('vn', 1090, 340, 1, 190) };
};
