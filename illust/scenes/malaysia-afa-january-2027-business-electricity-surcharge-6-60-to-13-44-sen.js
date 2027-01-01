module.exports = (L, a) => {
  const {C, g, floor, ground, hills, sea, skyline, blocks, house, person, coins, plane, palm, flag, doc, stamp, bank, board, arrow, car, phone, signal, factory, cship, shop, stall, magnifier, bulb, bars, safe, parcel, tag, route, crane, track, train, solar, pump, gavel, warn, rack, sprout, clouds, barrier, env, turbine, pylon, wire, gasPlant, charger, chip, pie, note, tower} = L;
  return { sun: [1070, 120, 48], body: hills(460) + ground(460, '#B9C79A') + pylon(170, 580, 1.25) + factory(330, 580, 1.25) + rack(570, 580, 0.9) + rack(660, 580, 0.9) + bars(800, 580, 200, [0.28, 0.5, 0.62, 1], [C.gray, C.gold, C.gold, C.red], 250) + flag('my', 1080, 340, 1, 240) };
};
