module.exports = (L, a) => {
  const {C, g, floor, ground, hills, sea, skyline, blocks, house, person, coins, plane, palm, flag, doc, stamp, bank, board, arrow, car, phone, signal, factory, cship, shop, stall, magnifier, bulb, bars, safe, parcel, tag, route, crane, track, train, solar, pump, gavel, warn, rack, sprout, clouds, barrier, env, turbine, pylon, wire, gasPlant, charger, chip, pie, note, tower} = L;
  return { sun: [1070, 120, 48], body: skyline('vn', 900, 500, 0.8, '#C3CEDA') + ground(500, '#C9CDBE') + bank(260, 580, 1.25) + bank(570, 580, 0.8) + bank(770, 580, 0.6) + magnifier(900, 300, 1) + coins(920, 580, 7, 1.2) + flag('vn', 1080, 340, 1, 240) };
};
