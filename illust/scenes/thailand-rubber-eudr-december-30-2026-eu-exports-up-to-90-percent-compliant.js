module.exports = (L, a) => {
  const {C, g, sea, ground, hills, clouds, floor, skyline, bank, board, arrow, coins, doc, stamp, gavel, rack, phone, person, shop, factory, parcel, magnifier, barrier, warn, cship, flag, safe} = L;
  const tree = (x, y, s) => g(x, y, s, `<rect x="-13" y="-190" width="26" height="190" fill="#B79B7C"/><circle cx="0" cy="-225" r="66" fill="${C.dgreen}"/><circle cx="-44" cy="-196" r="42" fill="${C.green}"/><circle cx="44" cy="-196" r="42" fill="${C.green}"/><path d="M-13 -96 L13 -76" stroke="#FFFFFF" stroke-width="6"/><path d="M6 -70 h28 l-5 24 h-18 Z" fill="${C.navy}"/><ellipse cx="20" cy="-70" rx="14" ry="4" fill="#FFFFFF"/>`);
  return { sun: [560, 130, 44], body: hills(450) + ground(500) + tree(130, 540, 1.2) + tree(310, 560, 1.2) + tree(490, 540, 1.2) + person(610, 590, 1.3, C.blue, C.gold) + doc(800, 480, 1.5, 0, 5, [2]) + magnifier(890, 420, 1) + parcel(1010, 565, 1.3) + flag('th', 1090, 300, 0.95, 211) };
};
