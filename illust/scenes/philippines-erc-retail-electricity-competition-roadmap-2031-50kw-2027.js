module.exports = (L, a) => {
  const {C, g, floor, ground, hills, sea, skyline, blocks, house, person, coins, plane, palm, flag, doc, stamp, bank, board, arrow, car, phone, signal, factory, cship, shop, stall, magnifier, bulb, bars, safe, parcel, tag, route, crane, track, train, solar, pump, gavel, warn, rack, sprout, clouds, barrier, env, turbine, pylon, wire, gasPlant, charger, chip, pie, note, tower} = L;
  return { sun: [1070, 120, 48], body: hills(460) + ground(460, '#B9C79A') + pylon(190, 580, 1.3) + route([[290,360],[420,250],[520,420]], C.red) + route([[290,360],[560,200],[740,410]], C.navy) + route([[290,360],[700,130],[930,420]], C.teal) + shop(480, 580, 1.1, C.red) + factory(660, 580, 1.05) + house(945, 580, 1.15, true) + flag('ph', 1080, 340, 1, 240) };
};
