module.exports = (L, a) => {
  const {C, g, floor, ground, hills, sea, skyline, blocks, house, person, coins, plane, palm, flag, doc, stamp, bank, board, arrow, car, phone, signal, factory, cship, shop, stall, magnifier, bulb, bars, safe, parcel, tag, route, crane, track, train, solar, pump, gavel, warn, rack, sprout, clouds, barrier, env, turbine, pylon, wire, gasPlant} = L;
  return { body: skyline('my', 900, 530, 0.85, '#C3CEDA') + floor(530) + factory(80, 530, 1.25) + doc(500, 440, 1.05, -4, 5, [1]) + person(660, 580, 1.25, C.navy) + person(740, 580, 1.25, C.teal) + person(820, 580, 1.25, C.red) + flag('my', 1090, 330, 1, 200) };
};
