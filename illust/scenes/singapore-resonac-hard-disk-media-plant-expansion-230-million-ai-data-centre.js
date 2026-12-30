module.exports = (L, a) => {
  const {C, g} = L;
  const {sea, ground, hills, floor, clouds, skyline, blocks, bank, board, arrow, coins, bars, note, doc, gavel, stamp, phone, person, factory, parcel, magnifier, warn, env, tag, crane, plane, cship, train, track, palm, stall, shop, house, safe, tower, signal, flag, pylon, wire, bulb, chip, rack, gasPlant, barrier, route, car} = L;
  const disk = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#C3C9D6"/><circle cx="${x}" cy="${y}" r="${r * 0.94}" fill="#DDE3EC"/><path d="M${x} ${y} L${x + r * 0.9} ${y - r * 0.25} A${r * 0.94} ${r * 0.94} 0 0 1 ${x + r * 0.72} ${y + r * 0.58} Z" fill="#FFFFFF" opacity="0.7"/><circle cx="${x}" cy="${y}" r="${r * 0.3}" fill="#8792A8"/><circle cx="${x}" cy="${y}" r="${r * 0.17}" fill="${C.navy}"/>`;
  return { sun: [1080, 120, 44], body: skyline('sg', 400, 500, 0.75, '#C5D0D8') + ground(500, '#B9C3B0') + factory(70, 500, 1.6) + disk(480, 410, 90) + disk(580, 395, 105) + disk(700, 380, 120) + rack(850, 560, 1.1) + rack(960, 560, 1.1) + flag('sg', 1100, 330, 1, 170) };
};
