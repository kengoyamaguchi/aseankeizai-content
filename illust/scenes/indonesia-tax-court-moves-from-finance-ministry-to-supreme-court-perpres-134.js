module.exports = (L, a) => {
  const {C, g, floor, ground, hills, sea, skyline, blocks, house, person, coins, plane, palm, flag, doc, stamp, bank, board, arrow, car, phone, signal, factory, cship, shop, stall, magnifier, bulb, bars, safe, parcel, tag, route, crane, track, train, solar, pump, gavel, warn, rack, sprout, clouds, barrier, env} = L;
  return { sun: [1080, 120, 46], body: skyline('id', 600, 500, 0.7, '#D3D8CC') + floor(530) + blocks(100, 530, [[0, 90, 220], [100, 90, 280]], '#9DB0C4') + route([[320, 400], [560, 230], [760, 340]], C.red, true) + doc(520, 500, 0.9, -4, 5, [1]) + gavel(400, 440, 0.8) + bank(890, 530, 1.05) + flag('id', 1095, 330, 1, 200) };
};
