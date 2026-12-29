module.exports = (L, a) => {
  const {C, g, sea, ground, hills, clouds, floor, skyline, bank, board, arrow, coins, doc, stamp, gavel, rack, phone, person, shop, factory, parcel, magnifier, barrier, warn, cship, flag, safe} = L;
  return { sun: [1080, 120, 44], body: hills(470) + ground(520) + factory(80, 540, 1.8) + person(440, 580, 1.4, C.blue, C.gold) + person(540, 580, 1.4, C.teal, C.gold) + person(640, 580, 1.4, C.navy, C.gold) + doc(850, 500, 1.6, 0, 5, [1]) + stamp(960, 500, 1.1) + flag('th', 1090, 320, 0.95, 211) };
};
