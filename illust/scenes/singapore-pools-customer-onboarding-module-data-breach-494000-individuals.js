module.exports = (L, a) => {
  const {C, g} = L;
  const {sea, ground, hills, floor, clouds, skyline, bank, arrow, coins, note, doc, gavel, stamp, rack, phone, person, factory, parcel, magnifier, warn, env, tag, lng, crane, plane, gasPlant, pylon, turbine, solar, candles, palm, stall, shop, flag} = L;
  return { body: skyline('sg', 190, 530, 0.95, '#CBD5E1') + floor(530) + rack(470, 520, 1.2) + doc(660, 500, 1, -6, 5) + magnifier(800, 380, 1.1) + warn(960, 240, 1) + flag('sg', 1070, 330, 1, 200) };
};
