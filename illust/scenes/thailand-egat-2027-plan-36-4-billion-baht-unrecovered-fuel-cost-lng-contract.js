module.exports = (L, a) => {
  const {C, g, floor, ground, hills, skyline, blocks, house, person, coins, plane, palm, flag, doc, stamp, bank, board, arrow, car, phone, signal, factory, cship, sea, shop, stall, magnifier, bulb, bars, safe, parcel, tag, bell, route, crane, track, lng, gasPlant, bess, pylon, wire, note, env, warn, tower, candles, solar, turbine} = L;
  return { sun: [1080, 110, 44], body: skyline('th', 960, 490, 0.75, '#D6C9B0') + ground(490, '#B9C3A5') + gasPlant(130, 545, 1.6) + pylon(420, 545, 1.3) + pylon(640, 545, 1.3) + wire([420, 290], [640, 290], 26) + bess(720, 550, 1.15) + coins(480, 595, 6, 1.0) + coins(560, 595, 8, 1.0) + person(990, 580, 1.1, C.navy) + flag('th', 1080, 300, 1, 190) };
};
