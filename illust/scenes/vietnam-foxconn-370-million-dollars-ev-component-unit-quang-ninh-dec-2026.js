module.exports = (L, a) => {
  const {C, g, floor, ground, hills, skyline, blocks, house, person, coins, plane, palm, flag, doc, stamp, bank, board, arrow, car, phone, signal, factory, cship, sea, shop, stall, magnifier, bulb, bars, safe, parcel, tag, bell, route, crane, track, lng, gasPlant, bess, pylon, wire, note, env, warn, tower, candles, solar, turbine, rack, pump, charger, chip, barrier} = L;
  return { sun: [1080, 120, 46], body: hills(440) + ground(480, '#B9C3A5') + ground(540, '#A7AFB8') + factory(90, 530, 1.7) + coins(450, 580, 9, 1.15) + coins(540, 580, 5, 1.15) + charger(660, 580, 1.15) + car(850, 585, 1.1, C.teal, true) + flag('vn', 1080, 300, 1, 180) };
};
