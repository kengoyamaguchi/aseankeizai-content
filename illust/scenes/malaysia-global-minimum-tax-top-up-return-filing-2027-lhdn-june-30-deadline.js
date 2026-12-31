module.exports = (L, a) => {
  const {C, g, floor, ground, hills, skyline, blocks, house, person, coins, plane, palm, flag, doc, stamp, bank, board, arrow, car, phone, signal, factory, cship, sea, shop, stall, magnifier, bulb, bars, safe, parcel, tag, bell, route, crane, track, lng, gasPlant, bess, pylon, wire, note, env, warn, tower, candles, solar, turbine} = L;
  return { body: skyline('my', 990, 530, 1, '#C5D0C0') + floor(530) + blocks(110, 530, [[0, 90, 220], [100, 80, 290], [190, 90, 170]], '#8FA6BC') + doc(490, 400, 1.6, -5, 6, [2, 4]) + stamp(590, 420, 1) + coins(680, 575, 5, 1.2) + coins(770, 575, 8, 1.2) + person(870, 580, 1.15, C.navy) + flag('my', 1095, 340, 1, 190) };
};
