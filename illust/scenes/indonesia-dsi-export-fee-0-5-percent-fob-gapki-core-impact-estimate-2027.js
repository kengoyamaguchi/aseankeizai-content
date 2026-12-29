module.exports = (L, a) => {
  const {C, g} = L;
  const {sea, ground, hills, floor, clouds, skyline, bank, arrow, coins, note, doc, gavel, stamp, rack, phone, person, factory, parcel, magnifier, warn, env, tag, lng, crane, plane, gasPlant, pylon, turbine, solar, candles, palm, stall, shop, flag} = L;
  return { body: hills(470) + ground(470, C.green) + palm(100, 530, 1.2) + palm(230, 545, 1) + factory(320, 535, 0.8) + doc(620, 530, 0.95, -5, 5) + stamp(720, 480, 0.9) + coins(880, 540, 5, 1.1) + tag(880, 270, 0.9, -8) + flag('id', 1060, 330, 1, 140) };
};
