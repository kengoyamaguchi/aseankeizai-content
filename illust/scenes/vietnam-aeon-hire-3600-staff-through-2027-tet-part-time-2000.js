module.exports = (L, a) => {
  const {C, g, sea, ground, hills, clouds, floor, skyline, bank, board, arrow, coins, doc, stamp, gavel, rack, phone, person, shop, factory, parcel, magnifier, barrier, warn, cship, flag, safe} = L;
  return { sun: [1080, 120, 44], body: hills(460) + ground(520, '#D9CDB8') + shop(90, 540, 2.5, C.blue) + person(430, 590, 1.35, C.navy) + person(530, 590, 1.35, C.teal) + person(630, 590, 1.35, C.gold) + person(730, 590, 1.35, C.blue) + parcel(850, 550, 1.5, C.red) + parcel(980, 550, 1.5, C.gold) + flag('vn', 1090, 320, 0.95, 211) };
};
