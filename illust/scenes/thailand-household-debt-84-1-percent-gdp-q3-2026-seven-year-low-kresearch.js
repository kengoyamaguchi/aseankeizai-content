module.exports = (L, a) => {
  const {C, g, floor, ground, hills, skyline, blocks, house, person, coins, plane, palm, flag, doc, stamp, bank, board, arrow, car, phone, signal, factory, cship, sea, shop, stall, magnifier, bulb, bars, safe, parcel, tag, bell, route, crane, track, lng, gasPlant, bess, pylon, wire, note, env, warn, tower, candles, solar, turbine, rack, pump, charger, chip, barrier} = L;
  return { body: skyline('th', 960, 530, 0.9, '#D6CBB2') + floor(530) + house(200, 530, 1.7, true) + bars(370, 530, 230, [0.95, 0.85, 0.84], [C.gray, C.gray, C.navy], 230) + coins(680, 580, 3, 1.15) + person(770, 580, 1.15, C.teal) + person(840, 580, 1.15, C.red) + doc(700, 390, 1, 5, 5, [2]) + flag('th', 1095, 340, 1, 190) };
};
