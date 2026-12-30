module.exports = (L, a) => {
  const {C, g, floor, ground, hills, skyline, blocks, house, person, coins, plane, palm, flag, doc, stamp, bank, board, arrow, car, phone, signal, factory, cship, sea, shop, stall, magnifier, bulb, bars, safe, parcel, tag, bell, route} = L;
  return { sun: [1090, 120, 46], body: hills(440, '#A9BBA9') + ground(440, '#9DB588') + ground(540, '#C9B68A') + palm(110, 520, 1.5) + palm(290, 530, 1.7) + palm(480, 520, 1.5) + magnifier(680, 330, 1.5) + doc(890, 400, 1.25, 5, 5, [1]) + stamp(960, 235, 1.1) + parcel(800, 565, 1.1, C.gold) + flag('id', 1080, 300, 1, 240) };
};
