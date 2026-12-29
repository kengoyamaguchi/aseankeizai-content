module.exports = (L, a) => {
  const {C, g, frame, sea, ground, hills, clouds, floor, plane, waves, skyline, blocks, bank, board, arrow, coins, note, tag, safe, bars, doc, stamp, gavel, chip, rack, car, charger, phone, person, shop, house, factory, palm, thermo, magnifier, barrier, track, train, flag, route, turbine, bulb, brain} = L;
  return { sun: [1090, 110, 42], body: skyline('ph', 1010, 540, 0.8, '#CBD5E1') + floor(540) + coins(110, 540, 6, 1.1) + coins(190, 540, 4, 1.1) + route([[225, 460], [280, 380], [335, 430]], C.navy) + safe(480, 530, 1.4) + route([[620, 420], [690, 340], [760, 430]], C.red) + person(800, 540, 1.3, C.navy) + person(880, 540, 1.3, C.gold) + flag('ph', 1100, 330, 0.9, 233) };
};
