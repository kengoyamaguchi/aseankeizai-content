module.exports = (L, a) => {
  const {C, g, floor, ground, hills, sea, skyline, blocks, house, person, coins, plane, palm, flag, doc, stamp, bank, board, arrow, car, phone, signal, factory, cship, shop, stall, magnifier, bulb, bars, safe, parcel, tag, route, crane, track, train, solar, pump, gavel, warn, rack, sprout, clouds, barrier, env, turbine, pylon, wire, gasPlant, charger} = L;
  return { body: skyline('my', 960, 530, 0.8, '#C3CEDA') + floor(530) + shop(110, 580, 1.5, C.teal) + doc(410, 440, 1.1, -4, 6, [1, 4]) + tag(620, 330, 0.8, -8) + arrow(620, 480, 0.9, 'down', C.teal) + coins(770, 590, 5, 1.3) + flag('my', 1080, 330, 1, 200) };
};
