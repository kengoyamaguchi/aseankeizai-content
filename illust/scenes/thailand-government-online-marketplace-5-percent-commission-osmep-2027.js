module.exports = (L, a) => {
  const {C, g} = L;
  const {sea, ground, hills, floor, clouds, skyline, bank, arrow, coins, note, doc, gavel, stamp, rack, phone, person, factory, parcel, magnifier, warn, env, tag, lng, crane, plane, gasPlant, pylon, turbine, solar, candles, palm, stall, shop, flag} = L;
  return { body: skyline('th', 170, 530, 0.9, '#D6C9B0') + floor(530) + stall(410, 520, 1, C.teal) + phone(610, 380, 1.15, `<rect x="-40" y="-80" width="80" height="46" rx="6" fill="${C.gold}"/><rect x="-40" y="-22" width="36" height="40" rx="5" fill="${C.blue}"/><rect x="4" y="-22" width="36" height="40" rx="5" fill="${C.red}"/><rect x="-40" y="32" width="80" height="18" rx="9" fill="${C.navy}"/>`) + parcel(790, 520, 1) + parcel(890, 520, 0.8) + tag(840, 280, 1, -8) + flag('th', 1070, 330, 1, 200) };
};
