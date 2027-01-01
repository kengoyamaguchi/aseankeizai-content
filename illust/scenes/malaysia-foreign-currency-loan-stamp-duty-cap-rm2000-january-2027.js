module.exports = (L, a) => {
  const {C, g, floor, ground, hills, sea, skyline, blocks, house, person, coins, plane, palm, flag, doc, stamp, bank, board, arrow, car, phone, signal, factory, cship, shop, stall, magnifier, bulb, bars, safe, parcel, tag, route, crane, track, train, solar, pump, gavel, warn, rack, sprout, clouds, barrier, env, turbine, pylon, wire, gasPlant, charger, chip, pie, note, tower} = L;
  return { sun: [1070, 120, 48], body: skyline('my', 880, 500, 0.8, '#C3CEDA') + ground(500, '#C9CDBE') + bank(240, 580, 1.15) + doc(520, 530, 1.25, -4, 5) + arrow(690, 430, 0.8, 'down', C.red) + coins(820, 580, 12, 1.25) + coins(930, 580, 2, 1.25) + flag('my', 1080, 340, 1, 240) };
};
