module.exports = (L, a) => {
  const {C, g, frame, sea, ground, hills, clouds, floor, plane, waves, skyline, blocks, bank, board, arrow, coins, note, tag, safe, bars, doc, stamp, gavel, chip, rack, car, charger, phone, person, shop, house, factory, palm, thermo, magnifier, barrier, track, train, flag, route, turbine, bulb, brain} = L;
  return { sun: [1090, 110, 42], body: hills(470) + ground(470, '#C3C9D6') + factory(80, 520, 1.7) + car(480, 575, 1.2, C.red) + car(790, 575, 1.1, C.blue) + board(620, 150, 330, 230, [0.72, 0.62, 0.5, 0.42, 0.34], C.navy) + flag('my', 1090, 320, 0.9, 167) + person(1010, 590, 1.15, C.navy, C.gold) };
};
