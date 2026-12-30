module.exports = (L, a) => {
  const {C, g} = L;
  const {sea, ground, hills, floor, clouds, skyline, blocks, bank, board, arrow, coins, bars, note, doc, gavel, stamp, phone, person, factory, parcel, magnifier, warn, env, tag, crane, plane, cship, train, track, palm, stall, shop, house, safe, tower, signal, flag, pylon, wire, bulb, chip, rack, gasPlant, barrier, route, car} = L;
  return { body: skyline('ph', 160, 540, 0.9, '#CBD5E1') + floor(540) + board(330, 130, 470, 290, [0.9, 0.78, 0.8, 0.62, 0.5, 0.42, 0.24, 0.12, 0.15], C.red) + coins(400, 540, 8, 1) + coins(490, 540, 5, 1) + coins(580, 540, 2, 1) + arrow(890, 270, 1, 'down', C.red) + parcel(900, 512, 1.1, C.gold) + person(730, 540, 1.1, C.navy) + flag('ph', 1080, 340, 1, 200) };
};
