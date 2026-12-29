module.exports = (L, a) => {
  const {C, g, sea, ground, hills, floor, skyline, bank, arrow, coins, doc, gavel, rack, phone, person, factory, parcel, magnifier, barrier, flng, lng, crane, chip, house, train, brain, pie, thermo, pump, stall, safe, route, flag} = L;
  return { sun: [1080, 120, 44], body: skyline('my', 160, 500, 0.9, '#CBD5E1') + ground(500, '#C9B99A') + g(330, 540, 1.3, `<path d="M-90 0 L-90 -70 A90 90 0 0 1 90 -70 L90 0 Z" fill="#8C93A3"/><path d="M-66 0 L-66 -66 A66 66 0 0 1 66 -66 L66 0 Z" fill="${C.navy}"/><path d="M-24 0 L-6 -60 M24 0 L6 -60" stroke="#D9CDB8" stroke-width="5"/>`) + crane(560, 540, 1.7, C.gold) + person(740, 550, 1.6, C.navy, '#FFFFFF') + arrow(840, 430, 0.8, 'right', C.red) + person(940, 550, 1.6, C.teal, C.gold) + flag('my', 1070, 320, 1, 180) };
};
