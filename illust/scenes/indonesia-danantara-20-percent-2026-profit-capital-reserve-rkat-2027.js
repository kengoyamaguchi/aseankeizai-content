module.exports = (L, a) => {
  const {C, g, sea, ground, hills, floor, skyline, bank, arrow, coins, doc, gavel, rack, phone, person, factory, parcel, magnifier, barrier, flng, lng, crane, chip, house, train, brain, pie, thermo, pump, stall, safe, route, flag} = L;
  return { body: skyline('id', 170, 530, 0.95, '#CBD5E1') + floor(530) + coins(330, 520, 9, 1.3) + pie(520, 360, 95, 0.2, C.gold) + arrow(690, 380, 0.9, 'right', C.navy) + safe(860, 520, 1.3) + flag('id', 1070, 330, 1, 200) };
};
