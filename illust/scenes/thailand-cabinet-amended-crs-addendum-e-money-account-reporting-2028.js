module.exports = (L, a) => {
  const {C, g, sea, ground, hills, floor, skyline, bank, arrow, coins, doc, gavel, rack, phone, person, factory, parcel, magnifier, barrier, flng, lng, crane, chip, house, train, brain, pie, thermo, pump, stall, safe, route, flag} = L;
  return { body: skyline('th', 170, 530, 0.9, '#CBD5E1') + floor(530) + bank(380, 530, 1.05) + route([[540,360],[640,270],[740,360]], C.navy, true) + phone(810, 398, 1.1, `<rect x="-40" y="-70" width="80" height="44" rx="8" fill="${C.blue}"/><circle cx="0" cy="20" r="24" fill="${C.gold}"/>`) + magnifier(960, 400, 0.9) + flag('th', 1080, 330, 1, 200) };
};
