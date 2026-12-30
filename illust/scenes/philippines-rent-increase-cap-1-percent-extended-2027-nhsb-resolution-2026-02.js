module.exports = (L, a) => {
  const {C, g, floor, ground, hills, skyline, blocks, house, person, coins, plane, palm, flag, doc, stamp, bank, board, arrow, car, phone, signal, factory, cship, sea, shop, stall, magnifier, bulb, bars, safe, parcel, tag, bell, route} = L;
  return { sun: [1080, 120, 46], body: skyline('ph', 930, 490, 0.9, '#CBD5E1') + ground(490, '#B9C3A5') + house(170, 540, 1.5, true) + house(370, 540, 1.5, true) + house(570, 540, 1.5, true) + g(480, 250, 1, '<rect x="-380" y="0" width="540" height="16" rx="8" fill="#C8463C"/>') + doc(800, 380, 1.2, 4, 5, [2]) + coins(790, 575, 2, 1.1) + person(950, 580, 1.1, C.navy) + flag('ph', 1080, 300, 1, 190) };
};
