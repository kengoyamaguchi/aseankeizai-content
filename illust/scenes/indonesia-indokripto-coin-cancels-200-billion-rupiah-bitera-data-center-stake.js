module.exports = (L, a) => {
  const {C, g, sea, ground, hills, clouds, floor, skyline, bank, board, arrow, coins, doc, stamp, gavel, rack, phone, person, shop, factory, parcel, magnifier, barrier, warn, cship, flag, safe} = L;
  return { sun: [1085, 110, 40], body: floor(540) + coins(150, 545, 8, 1.3) + coins(260, 545, 11, 1.3) + arrow(420, 420, 1.1, 'left', C.red) + rack(600, 545, 1.5) + rack(745, 545, 1.5) + rack(890, 545, 1.5) + flag('id', 1085, 320, 0.95, 232) };
};
