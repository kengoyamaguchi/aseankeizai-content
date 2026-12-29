module.exports = (L, a) => {
  const {C, g, sea, ground, hills, floor, skyline, bank, arrow, coins, doc, gavel, rack, phone, person, factory, parcel, magnifier, barrier, flng, lng, crane, chip, house, train, brain, pie, thermo, pump, stall, safe, route, flag} = L;
  return { sun: [1080, 120, 44], body: skyline('id', 170, 500, 0.9, '#CBD5E1') + hills(450) + ground(500, '#A9BF8C') + house(330, 540, 1.4, true) + house(530, 540, 1.4, true) + house(730, 540, 1.4, true) + doc(890, 480, 0.9, 5, 5) + coins(1000, 545, 4, 1) + flag('id', 1080, 310, 1, 190) };
};
