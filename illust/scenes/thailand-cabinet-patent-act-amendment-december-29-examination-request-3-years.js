module.exports = (L, a) => {
  const {C, g, frame, sea, ground, hills, clouds, floor, plane, waves, skyline, blocks, bank, board, arrow, coins, note, tag, safe, bars, doc, stamp, gavel, chip, rack, car, charger, phone, person, shop, house, factory, palm, thermo, magnifier, barrier, track, train, flag, route, turbine, bulb, brain} = L;
  return { sun: [1090, 110, 42], body: skyline('th', 980, 540, 0.8, '#D6C9B0') + floor(540) + bulb(200, 260, 1.4) + route([[285, 270], [350, 200], [410, 280]], C.navy) + doc(520, 500, 1.6, -4, 7, [2]) + stamp(640, 440, 1.1) + person(780, 540, 1.3, C.teal) + flag('th', 1090, 330, 0.9, 233) };
};
