module.exports = (L, a) => {
  const {C, g, floor, ground, hills, sea, skyline, blocks, house, person, coins, plane, palm, flag, doc, stamp, bank, board, arrow, car, phone, signal, factory, cship, shop, stall, magnifier, bulb, bars, safe, parcel, tag, route, crane, track, train, solar, pump, gavel, warn, rack, sprout, clouds, barrier, env, turbine, pylon, wire, gasPlant, charger, chip, pie, note, tower} = L;
  return { sun: [1070, 120, 48], body: skyline('id', 860, 500, 0.8, '#C3CEDA') + ground(500, '#C9CDBE') + car(190, 580, 1, C.blue) + pump(410, 580, 1.35) + pump(590, 580, 1.35, C.red) + coins(780, 580, 6, 1.25) + coins(890, 580, 14, 1.25) + flag('id', 1080, 340, 1, 240) };
};
