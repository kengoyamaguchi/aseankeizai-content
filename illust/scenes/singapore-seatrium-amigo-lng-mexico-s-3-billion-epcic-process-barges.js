module.exports = (L, a) => {
  const {C, g, sea, ground, hills, floor, skyline, bank, arrow, coins, doc, gavel, rack, phone, person, factory, parcel, magnifier, barrier, flng, lng, crane, chip, house, train, brain, pie, thermo, pump, stall, safe, route, flag} = L;
  return { sun: [1080, 120, 46], body: skyline('sg', 180, 400, 0.8, '#C5D0DC') + sea(400, [[120,560,80],[520,590,90],[900,580,80]]) + flng(330, 490, 1.5) + lng(840, 560, 0.95) };
};
