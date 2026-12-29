module.exports = (L, a) => {
  const {C, g, sea, ground, hills, clouds, floor, skyline, bank, board, arrow, coins, doc, stamp, gavel, rack, phone, person, shop, factory, parcel, magnifier, barrier, warn, cship, flag, safe} = L;
  return { sun: [1090, 130, 44], body: hills(460) + ground(520, '#D9CDB8') + bank(230, 540, 1.3) + person(470, 590, 1.35, C.navy) + person(820, 590, 1.35, C.teal) + person(910, 590, 1.35, C.blue) + doc(645, 380, 1.25, 0, 5, [1, 3]) + gavel(860, 250, 0.9) + flag('my', 1100, 340, 0.95, 189) };
};
