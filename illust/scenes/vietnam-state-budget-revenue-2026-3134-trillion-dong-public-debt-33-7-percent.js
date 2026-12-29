module.exports = (L, a) => {
  const {C, g, sea, ground, hills, floor, skyline, bank, arrow, coins, doc, gavel, rack, phone, person, factory, parcel, magnifier, barrier, flng, lng, crane, chip, house, train, brain, pie, thermo, pump, stall, safe, route, flag} = L;
  return { body: skyline('vn', 1000, 530, 0.85, '#CBD5E1') + floor(530) + bank(220, 530, 1.25) + coins(450, 520, 3, 1.2) + coins(550, 520, 6, 1.2) + coins(650, 520, 10, 1.2) + train(740, 519, 0.8, 1) + arrow(560, 270, 1, 'up', C.teal) + flag('vn', 1090, 330, 1, 200) };
};
