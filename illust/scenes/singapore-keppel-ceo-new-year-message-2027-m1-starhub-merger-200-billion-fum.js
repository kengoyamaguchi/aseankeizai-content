module.exports = (L, a) => {
  const {C, g, floor, ground, hills, sea, skyline, blocks, house, person, coins, plane, palm, flag, doc, stamp, bank, board, arrow, car, phone, signal, factory, cship, shop, stall, magnifier, bulb, bars, safe, parcel, tag, route, crane, track, train, solar, pump, gavel, warn, rack, sprout, clouds, barrier, env, turbine, pylon, wire, gasPlant, charger, chip, pie, note, tower} = L;
  return { sun: [1070, 120, 48], body: skyline('sg', 860, 500, 0.8, '#C3CEDA') + ground(500, '#C9CDBE') + tower(150, 580, 1.05) + tower(290, 580, 0.8) + route([[200,330],[330,230],[460,340]], C.navy) + signal(530, 390, 62, C.red) + rack(660, 580, 0.95) + rack(755, 580, 0.95) + coins(900, 580, 6, 1.25) + coins(1000, 580, 12, 1.25) + flag('sg', 1080, 340, 1, 240) };
};
