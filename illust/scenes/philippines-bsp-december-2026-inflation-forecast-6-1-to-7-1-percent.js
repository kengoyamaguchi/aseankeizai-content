module.exports = (L, a) => {
  const {C, g, sea, ground, hills, floor, skyline, bank, arrow, coins, doc, gavel, rack, phone, person, factory, parcel, magnifier, barrier, flng, lng, crane, chip, house, train, brain, pie, thermo, pump, stall, safe, route, flag} = L;
  return { body: skyline('ph', 1000, 530, 0.85, '#CBD5E1') + floor(530) + bank(210, 530, 1.1) + thermo(450, 460, 1.4, 0.7) + arrow(580, 330, 1, 'down', C.teal) + pump(720, 530, 1.1) + stall(900, 530, 0.95, C.red) + flag('ph', 1085, 330, 1, 200) };
};
