module.exports = (L, a) => {
  const {C, g, floor, ground, hills, sea, skyline, blocks, house, person, coins, plane, palm, flag, doc, stamp, bank, board, arrow, car, phone, signal, factory, cship, shop, stall, magnifier, bulb, bars, safe, parcel, tag, route, crane, track, train, solar, pump, gavel, warn, rack, sprout, clouds, barrier, env, turbine, pylon, wire, gasPlant, charger, chip, pie, note, tower} = L;
  return { sun: [1070, 120, 48], body: ground(500, '#C9CDBE') + blocks(110, 580, [[0,80,250],[92,70,330],[174,80,210]], '#7C8CA6') + route([[380,330],[500,230],[610,330]], C.red) + bank(680, 580, 1.15) + coins(910, 580, 11, 1.3) + coins(1000, 580, 5, 1.3) + warn(925, 300, 0.9) + flag('ph', 1080, 340, 1, 240) };
};
