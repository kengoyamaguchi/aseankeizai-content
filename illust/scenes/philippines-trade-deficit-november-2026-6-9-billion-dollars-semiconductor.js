module.exports = (L, a) => {
  const {C, g, sea, ground, hills, floor, skyline, bank, arrow, coins, doc, gavel, rack, phone, person, factory, parcel, magnifier, barrier, flng, lng, crane, chip, house, train, brain, pie, thermo, pump, stall, safe, route, flag} = L;
  return { sun: [1090, 120, 42], body: skyline('ph', 150, 480, 0.8, '#CBD5E1') + ground(480, '#C9BFA8') + crane(330, 480, 1.7, C.red) + chip(560, 340, 1) + parcel(720, 440, 1.4, C.gold) + parcel(850, 440, 1.4, C.gold) + parcel(980, 440, 1.4, C.teal) + flag('ph', 1080, 290, 1, 190) };
};
