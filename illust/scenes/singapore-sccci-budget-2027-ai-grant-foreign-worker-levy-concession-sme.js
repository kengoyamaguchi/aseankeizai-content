module.exports = (L, a) => {
  const {C, g, sea, ground, hills, floor, skyline, bank, arrow, coins, doc, gavel, rack, phone, person, factory, parcel, magnifier, barrier, flng, lng, crane, chip, house, train, brain, pie, thermo, pump, stall, safe, route, flag} = L;
  return { body: skyline('sg', 1000, 530, 0.85, '#CBD5E1') + floor(530) + person(120, 550, 1.5, C.navy) + person(210, 550, 1.5, C.teal) + person(300, 550, 1.5, C.gold) + doc(470, 460, 1.2, -4, 6, [1,3]) + brain(700, 330, 1) + coins(840, 530, 5, 1.1) + flag('sg', 1080, 340, 1, 190) };
};
