module.exports = (L, a) => {
  const {C, g, sea, ground, hills, floor, skyline, bank, arrow, coins, doc, gavel, rack, phone, person, factory, parcel, magnifier, barrier, flng, lng, crane, chip, house, train, brain, pie, thermo, pump, stall, safe, route, flag} = L;
  return { body: skyline('th', 170, 530, 0.95, '#CBD5E1') + floor(530) + rack(400, 530, 1.15) + rack(520, 530, 1.15) + parcel(700, 498, 1.15, C.gold) + parcel(810, 498, 1.15, C.teal) + coins(930, 520, 3, 1) + arrow(1000, 300, 1.1, 'down', C.red) + flag('th', 1080, 330, 1, 200) };
};
