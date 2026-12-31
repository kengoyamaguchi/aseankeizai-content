module.exports = (L, a) => {
  const {C, g, floor, ground, hills, skyline, blocks, house, person, coins, plane, palm, flag, doc, stamp, bank, board, arrow, car, phone, signal, factory, cship, sea, shop, stall, magnifier, bulb, bars, safe, parcel, tag, bell, route, crane, track, lng, gasPlant, bess, pylon, wire, note, env, warn, tower, candles, solar, turbine} = L;
  return { body: skyline('id', 990, 530, 0.95, '#D6C9B0') + floor(530) + board(300, 130, 520, 300, [0.86, 0.95, 0.7, 0.62, 0.45, 0.38, 0.2, 0.24], C.red) + bank(170, 530, 0.9) + person(420, 575, 1.1, C.navy) + person(500, 575, 1.1, C.teal) + person(580, 575, 1.1, C.gold) + coins(760, 580, 3, 1.1) + flag('id', 1090, 340, 1, 190) };
};
