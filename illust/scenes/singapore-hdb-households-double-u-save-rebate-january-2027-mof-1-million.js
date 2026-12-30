module.exports = (L, a) => {
  const {C, g, floor, ground, hills, skyline, blocks, house, person, coins, plane, palm, flag, doc, stamp, bank, board, arrow, car, phone, signal, factory, cship, sea, shop, stall, magnifier, bulb, bars, safe, parcel, tag, bell, route} = L;
  return { sun: [1080, 120, 46], body: skyline('sg', 960, 500, 0.8, '#C5D0D8') + ground(500, '#B9C3B0') + blocks(90, 500, [[0, 100, 270, '#F7F4EE'], [112, 100, 320, '#E9E3D6'], [224, 100, 250, '#F7F4EE']], '#E9E3D6') + bulb(540, 330, 1.6) + coins(700, 560, 5, 1.2) + coins(810, 560, 10, 1.2) + person(480, 575, 1, C.navy) + person(580, 575, 1, C.teal) + flag('sg', 1080, 320, 1, 180) };
};
