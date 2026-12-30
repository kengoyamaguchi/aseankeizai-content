module.exports = (L, a) => {
  const {C, g, floor, ground, hills, skyline, blocks, house, person, coins, plane, palm, flag, doc, stamp, bank, board, arrow, car, phone, signal, factory, cship, sea, shop, stall, magnifier, bulb, bars, safe, parcel, tag, bell, route} = L;
  return { body: skyline('sg', 1000, 530, 0.85, '#C5D0D8') + floor(530) + house(180, 550, 1.7, true) + board(330, 150, 420, 270, [0.62, 0.36, 0.14, 0.2, 0.34, 0.46], C.red) + tag(880, 260, 0.9, -8) + coins(380, 570, 4, 1.1) + coins(470, 570, 6, 1.1) + coins(560, 570, 9, 1.1) + person(700, 575, 1.1, C.navy) + flag('sg', 1080, 340, 1, 190) };
};
