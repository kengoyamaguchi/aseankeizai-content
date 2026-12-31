module.exports = (L, a) => {
  const {C, g, floor, ground, hills, skyline, blocks, house, person, coins, plane, palm, flag, doc, stamp, bank, board, arrow, car, phone, signal, factory, cship, sea, shop, stall, magnifier, bulb, bars, safe, parcel, tag, bell, route, crane, track, lng, gasPlant, bess, pylon, wire, note, env, warn, tower, candles, solar, turbine} = L;
  return { body: skyline('sg', 980, 530, 0.85, '#C5D0D8') + floor(530) + blocks(100, 530, [[0, 100, 300]], '#8FA6BC') + blocks(230, 530, [[0, 100, 240]], '#7E93AC') + blocks(360, 530, [[0, 100, 180]], '#9DB4CC') + doc(610, 420, 1.45, -4, 6, [1, 3]) + magnifier(660, 330, 1.0) + coins(770, 575, 7, 1.2) + person(880, 580, 1.15, C.navy) + flag('sg', 1090, 340, 1, 190) };
};
