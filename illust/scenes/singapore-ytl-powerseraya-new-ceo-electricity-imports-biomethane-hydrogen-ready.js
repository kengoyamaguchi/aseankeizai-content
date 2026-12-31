module.exports = (L, a) => {
  const {C, g, floor, ground, hills, sea, skyline, blocks, house, person, coins, plane, palm, flag, doc, stamp, bank, board, arrow, car, phone, signal, factory, cship, shop, stall, magnifier, bulb, bars, safe, parcel, tag, route, crane, track, train, solar, pump, gavel, warn, rack, sprout, clouds, barrier, env, turbine, pylon, wire, gasPlant} = L;
  return { sun: [1060, 120, 48], body: skyline('sg', 860, 500, 0.85, '#C3CEDA') + ground(500, '#B9C79A') + gasPlant(90, 560, 1.35) + person(530, 580, 1.3, C.navy) + pylon(680, 560, 1.1) + sprout(850, 540, 1.3) + flag('sg', 1080, 340, 1, 200) };
};
