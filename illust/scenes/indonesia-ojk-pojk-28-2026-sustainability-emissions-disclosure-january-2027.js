module.exports = (L, a) => {
  const {C, g, floor, ground, hills, sea, skyline, blocks, house, person, coins, plane, palm, flag, doc, stamp, bank, board, arrow, car, phone, signal, factory, cship, shop, stall, magnifier, bulb, bars, safe, parcel, tag, route, crane, track, train, solar, pump, gavel, warn, rack, sprout, clouds, barrier, env, turbine, pylon, wire, gasPlant, charger, chip, pie, note, tower} = L;
  return { sun: [1070, 120, 48], body: ground(500, '#C9CDBE') + bank(250, 580, 1.15) + factory(460, 580, 1.25) + doc(760, 540, 1.2, -4, 6, [2]) + magnifier(900, 290, 1.05) + sprout(960, 540, 1.1) + flag('id', 1080, 340, 1, 240) };
};
