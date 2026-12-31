module.exports = (L, a) => {
  const {C, g, floor, ground, hills, sea, skyline, blocks, house, person, coins, plane, palm, flag, doc, stamp, bank, board, arrow, car, phone, signal, factory, cship, shop, stall, magnifier, bulb, bars, safe, parcel, tag, route, crane, track, train, solar, pump, gavel, warn, rack, sprout, clouds, barrier, env} = L;
  return { sun: [1080, 120, 48], body: hills(470) + ground(470, '#B9C79A') + factory(90, 530, 1.3) + person(380, 580, 1.25, C.navy, C.gold) + person(460, 580, 1.25, C.teal, C.gold) + person(540, 580, 1.25, C.red, C.gold) + coins(660, 580, 2, 1.25) + coins(755, 580, 4, 1.25) + coins(850, 580, 7, 1.25) + arrow(755, 390, 0.8, 'up', C.red) + palm(960, 540, 0.9) + flag('ph', 1095, 330, 1, 200) };
};
