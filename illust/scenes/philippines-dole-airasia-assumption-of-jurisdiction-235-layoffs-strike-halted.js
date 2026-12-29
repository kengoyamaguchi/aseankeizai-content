module.exports = (L, a) => {
  const {C, g} = L;
  const {sea, ground, hills, floor, clouds, skyline, bank, arrow, coins, note, doc, gavel, stamp, rack, phone, person, factory, parcel, magnifier, warn, env, tag, lng, crane, plane, gasPlant, pylon, turbine, solar, candles, palm, stall, shop, flag} = L;
  return { body: skyline('ph', 180, 530, 0.95, '#CBD5E1') + floor(530) + clouds([[640, 120, 0.9]]) + plane(800, 210, 1.4) + [430, 500, 570].map(x => person(x, 520, 1.1, C.navy, C.deep)).join('') + gavel(790, 430, 1) + doc(940, 500, 0.8, 6, 5) + flag('ph', 1070, 330, 1, 200) };
};
