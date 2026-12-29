module.exports = (L, a) => {
  const {C, g} = L;
  const {sea, ground, hills, floor, clouds, skyline, bank, arrow, coins, note, doc, gavel, stamp, rack, phone, person, factory, parcel, magnifier, warn, env, tag, lng, crane, plane, gasPlant, pylon, turbine, solar, candles, palm, stall, shop, flag} = L;
  return { body: skyline('my', 180, 530, 0.95, '#C5D0C0') + floor(530) + phone(460, 390, 1.1, `<circle cx="0" cy="-30" r="26" fill="${C.gold}"/><rect x="-34" y="24" width="68" height="18" rx="9" fill="${C.navy}"/>`) + [0, 1, 2].map(i => note(620, 280 + i * 85, 0.65, 0)).join('') + arrow(715, 365, 0.6, 'right', C.navy) + bank(905, 520, 0.95) + flag('my', 1085, 330, 1, 200) };
};
