module.exports = (L, a) => {
  const {C, g, floor, ground, hills, sea, skyline, blocks, house, person, coins, plane, palm, flag, doc, stamp, bank, board, arrow, car, phone, signal, factory, cship, shop, stall, magnifier, bulb, bars, safe, parcel, tag, route, crane, track, train, solar, pump, gavel, warn, rack, sprout, clouds, barrier, env, turbine, pylon, wire, gasPlant} = L;
  return { body: skyline('ph', 880, 530, 0.9, '#C3CEDA') + floor(530) + bank(260, 530, 1.05) + coins(480, 580, 7, 1.25) + coins(580, 580, 5, 1.25) + coins(680, 580, 3, 1.25) + arrow(765, 440, 0.8, 'down', C.red) + flag('ph', 1090, 330, 1, 200) };
};
