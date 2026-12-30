module.exports = (L, a) => {
  const {C, g} = L;
  const {sea, ground, hills, floor, clouds, skyline, blocks, bank, board, arrow, coins, bars, note, doc, gavel, stamp, phone, person, factory, parcel, magnifier, warn, env, tag, crane, plane, cship, train, track, palm, stall, shop, house, safe, tower, signal, flag, pylon, wire, bulb, chip, rack, gasPlant, barrier, route, car} = L;
  return { sun: [1080, 130, 50], body: skyline('sg', 980, 500, 0.9, '#C5D0D8') + ground(500, '#B9C3B0') + blocks(80, 500, [[0, 90, 230, '#E9E3D6'], [100, 90, 290, '#F7F4EE'], [200, 90, 250, '#E9E3D6']], '#E9E3D6') + pylon(410, 560, 1.15) + bulb(590, 330, 1.7) + coins(720, 560, 3, 1.1) + coins(810, 560, 6, 1.1) + coins(900, 560, 10, 1.1) + flag('sg', 1090, 330, 1, 170) };
};
