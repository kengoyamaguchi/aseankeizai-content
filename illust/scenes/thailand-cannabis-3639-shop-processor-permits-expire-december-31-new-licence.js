module.exports = (L, a) => {
  const {C, g, floor, ground, hills, sea, skyline, blocks, house, person, coins, plane, palm, flag, doc, stamp, bank, board, arrow, car, phone, signal, factory, cship, shop, stall, magnifier, bulb, bars, safe, parcel, tag, route, crane, track, train, solar, pump, gavel, warn, rack, sprout, clouds, barrier, env, turbine, pylon, wire, gasPlant} = L;
  return { sun: [1060, 120, 48], body: skyline('th', 880, 530, 0.8, '#C3CEDA') + ground(530, '#CDBE9C') + shop(110, 580, 1.3, C.green) + shop(330, 580, 1.3, C.gray) + barrier(560, 505, 190) + doc(680, 420, 1, 5, 5, [1]) + flag('th', 1090, 330, 1, 200) };
};
