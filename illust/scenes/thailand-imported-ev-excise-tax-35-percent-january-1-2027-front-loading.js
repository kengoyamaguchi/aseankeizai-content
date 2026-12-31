module.exports = (L, a) => {
  const {C, g, floor, ground, hills, sea, skyline, blocks, house, person, coins, plane, palm, flag, doc, stamp, bank, board, arrow, car, phone, signal, factory, cship, shop, stall, magnifier, bulb, bars, safe, parcel, tag, route, crane, track, train, solar, pump, gavel, warn, rack, sprout, clouds, barrier, env, turbine, pylon, wire, gasPlant, charger} = L;
  return { sun: [1070, 120, 48], body: skyline('th', 960, 500, 0.8, '#C3CEDA') + ground(500, '#C9CDBE') + car(180, 580, 1.1, C.blue, true) + car(470, 580, 1.1, C.teal, true) + tag(360, 300, 0.9, -8) + charger(690, 580, 1.1) + factory(810, 580, 1.3) + flag('th', 1080, 330, 1, 170) };
};
