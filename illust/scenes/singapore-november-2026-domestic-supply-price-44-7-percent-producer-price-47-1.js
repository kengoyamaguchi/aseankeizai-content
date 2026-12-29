module.exports = (L, a) => {
  const {C, g, sea, ground, hills, clouds, floor, skyline, bank, board, arrow, coins, doc, stamp, gavel, rack, phone, person, shop, factory, parcel, magnifier, barrier, warn, cship, flag, safe} = L;
  const drum = (x, y) => g(x, y, 1, `<rect x="-38" y="-104" width="76" height="104" rx="6" fill="${C.navy}"/><path d="M-38 -70 H38 M-38 -36 H38" stroke="#FFFFFF" stroke-width="4"/>`);
  return { sun: [1085, 110, 40], body: hills(460) + ground(520) + factory(70, 545, 1.7) + drum(420, 560) + drum(510, 560) + board(600, 170, 380, 250, [0.3, 0.45, 0.62, 0.78, 0.94, 0.84], C.red) + parcel(700, 550, 1.3) + parcel(830, 550, 1.3, C.gold) + flag('sg', 1090, 320, 0.95, 211) };
};
