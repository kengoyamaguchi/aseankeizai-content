module.exports = (L, a) => {
  const {C, g, floor, ground, hills, sea, skyline, blocks, house, person, coins, plane, palm, flag, doc, stamp, bank, board, arrow, car, phone, signal, factory, cship, shop, stall, magnifier, bulb, bars, safe, parcel, tag, route, crane, track, train, solar, pump, gavel, warn, rack, sprout, clouds, barrier, env, turbine, pylon, wire, gasPlant, charger, chip, pie, note, tower} = L;
  return { sun: [1070, 120, 48], body: ground(500, '#C9CDBE') + doc(170, 540, 1.1, -6, 5) + stamp(170, 290, 1) + arrow(340, 430, 0.8, 'right', C.red) + factory(430, 580, 1.55) + crane(775, 580, 1.25) + car(960, 580, 0.8, C.teal, true) + flag('th', 1080, 340, 1, 240) };
};
