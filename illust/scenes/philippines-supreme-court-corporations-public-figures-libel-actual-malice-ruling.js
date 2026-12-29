module.exports = (L, a) => {
  const {C, g, frame, sea, ground, hills, clouds, floor, plane, waves, skyline, blocks, bank, board, arrow, coins, note, tag, safe, bars, doc, stamp, gavel, chip, rack, car, charger, phone, person, shop, house, factory, palm, thermo, magnifier, barrier, track, train, flag, route, turbine, bulb, brain} = L;
  return { sun: [1090, 110, 42], body: skyline('ph', 990, 540, 0.75, '#CBD5E1') + floor(540) + bank(240, 540, 1.35) + gavel(520, 369, 1.2) + doc(720, 500, 1.4, 5, 6, [2]) + magnifier(860, 420, 0.8) + flag('ph', 1100, 330, 0.9, 233) };
};
