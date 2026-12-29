module.exports = (L, a) => {
  const {C, g} = L;
  const {sea, ground, hills, floor, clouds, skyline, bank, arrow, coins, note, doc, gavel, stamp, rack, phone, person, factory, parcel, magnifier, warn, env, tag, lng, crane, plane, gasPlant, pylon, turbine, solar, candles, palm, stall, shop, flag} = L;
  return { body: hills(400) + sea(400, [[250, 580, 80], [520, 610, 70], [900, 590, 90]]) + `<path d="M560 430 L1200 430 L1200 560 L640 560 Z" fill="${C.green}"/>` + lng(150, 510, 1.1) + gasPlant(700, 530, 1.1) + pylon(920, 535, 0.8) + factory(1010, 535, 0.9) };
};
