module.exports = (L, a) => {
  const {C, g, floor, ground, hills, skyline, blocks, house, person, coins, plane, palm, flag, doc, stamp, bank, board, arrow, car, phone, signal, factory, cship, sea, shop, stall, magnifier, bulb, bars, safe, parcel, tag, bell, route, crane, track, lng, gasPlant, bess, pylon, wire, note, env, warn, tower, candles, solar, turbine} = L;
  return { sun: [1080, 120, 46], body: skyline('th', 200, 480, 0.8, '#D6C9B0') + ground(480, '#C9B68A') + factory(760, 540, 1.9) + route([[800, 320], [600, 40], [250, 330]], C.navy, true) + doc(470, 420, 1.35, -5, 5, [1]) + stamp(540, 430, 1) + coins(130, 565, 4, 1.2) + coins(230, 565, 7, 1.2) + coins(330, 565, 9, 1.2) + person(660, 575, 1.1, C.navy) + flag('th', 90, 290, 1, 190) };
};
