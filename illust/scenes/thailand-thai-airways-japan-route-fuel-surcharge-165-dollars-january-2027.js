module.exports = (L, a) => {
  const {C, g} = L;
  const {sea, ground, hills, floor, clouds, skyline, bank, arrow, coins, note, doc, gavel, stamp, rack, phone, person, factory, parcel, magnifier, warn, env, tag, lng, crane, plane, gasPlant, pylon, turbine, solar, candles, palm, stall, shop, flag} = L;
  return { body: skyline('th', 180, 530, 0.95, '#D6C9B0') + floor(530) + clouds([[700, 130, 1], [980, 200, 0.8]]) + plane(600, 250, 1.5) + coins(480, 520, 4, 1.2) + arrow(630, 460, 0.7, 'right', C.navy) + coins(780, 520, 7, 1.2) + flag('th', 1050, 330, 1, 200) };
};
