module.exports = (L, a) => {
  const {C, g, floor, ground, hills, sea, skyline, blocks, house, person, coins, plane, palm, flag, doc, stamp, bank, board, arrow, car, phone, signal, factory, cship, shop, stall, magnifier, bulb, bars, safe, parcel, tag, route, crane, track, train, solar, pump, gavel, warn, rack, sprout, clouds, barrier, env, turbine, pylon, wire, gasPlant, charger} = L;
  return { sun: [1070, 120, 50], body: skyline('vn', 930, 500, 0.85, '#C3CEDA') + ground(500) + factory(90, 580, 1.5) + crane(430, 580, 1.4) + coins(560, 590, 5, 1.2) + coins(650, 590, 9, 1.2) + bars(730, 580, 180, [0.4, 0.55, 0.7, 0.95], [C.gray, C.gray, C.gold, C.red], 220) + flag('vn', 1080, 330, 1, 170) };
};
