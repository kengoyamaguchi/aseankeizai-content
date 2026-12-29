module.exports = (L, a) => {
  const {C, g} = L;
  const {sea, ground, hills, floor, clouds, skyline, bank, arrow, coins, note, doc, gavel, stamp, rack, phone, person, factory, parcel, magnifier, warn, env, tag, lng, crane, plane, gasPlant, pylon, turbine, solar, candles, palm, stall, shop, flag} = L;
  return { body: skyline('vn', 180, 530, 0.95, '#CBD5E1') + floor(530) + plane(620, 190, 1.2) + crane(420, 520, 1.1) + doc(660, 500, 0.95, -6, 5) + magnifier(780, 390, 1) + coins(940, 520, 6, 1.1) + flag('vn', 1070, 330, 1, 200) };
};
