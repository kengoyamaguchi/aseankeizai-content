module.exports = (L, a) => {
  const {C, g} = L;
  const {sea, ground, hills, floor, clouds, skyline, bank, arrow, coins, note, doc, gavel, stamp, rack, phone, person, factory, parcel, magnifier, warn, env, tag, lng, crane, plane, gasPlant, pylon, turbine, solar, candles, palm, stall, shop, flag} = L;
  return { body: hills(470, '#A8B9C9') + ground(470, C.green) + turbine(150, 540, 1) + solar(320, 540, 180) + env(560, 460, 0.9) + gavel(800, 450, 0.9) + pylon(930, 550, 0.8) + flag('ph', 1060, 330, 1, 140) };
};
