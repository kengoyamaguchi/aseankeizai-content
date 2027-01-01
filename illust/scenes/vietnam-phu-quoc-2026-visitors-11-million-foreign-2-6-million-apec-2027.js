module.exports = (L, a) => {
  const {C, g, floor, ground, hills, sea, skyline, blocks, house, person, coins, plane, palm, flag, doc, stamp, bank, board, arrow, car, phone, signal, factory, cship, shop, stall, magnifier, bulb, bars, safe, parcel, tag, route, crane, track, train, solar, pump, gavel, warn, rack, sprout, clouds, barrier, env, turbine, pylon, wire, gasPlant, charger, chip, pie, note, tower} = L;
  return { sun: [1070, 120, 48], body: hills(430) + sea(430, [[700,480,70],[950,470,80],[1080,475,50]]) + ground(510, '#E3D2A4') + plane(640, 230, 1.3) + palm(130, 585, 1.5) + palm(1060, 585, 1.2) + person(420, 585, 1, C.red) + person(490, 585, 1, C.teal) + person(560, 585, 1, C.gold) + house(780, 585, 1.1, true) };
};
