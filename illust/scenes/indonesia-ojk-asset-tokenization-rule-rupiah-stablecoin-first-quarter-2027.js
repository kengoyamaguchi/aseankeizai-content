module.exports = (L, a) => {
  const {C, g, frame, sea, ground, hills, clouds, floor, plane, waves, skyline, blocks, bank, board, arrow, coins, note, tag, safe, bars, doc, stamp, gavel, chip, rack, car, charger, phone, person, shop, house, factory, palm, thermo, magnifier, barrier, track, train, flag, route, turbine, bulb, brain} = L;
  const p = `<circle cx="0" cy="-34" r="30" fill="${C.gold}"/><circle cx="0" cy="-34" r="20" fill="none" stroke="#FFFFFF" stroke-width="4"/>` + [0,1,2,3,4,5].map(i => `<rect x="${-39 + (i % 3) * 28}" y="${14 + Math.floor(i / 3) * 30}" width="22" height="22" rx="4" fill="${i % 2 ? C.teal : C.navy}"/>`).join('');
  return { sun: [1080, 110, 42], body: skyline('id', 960, 540, 0.95, '#CBD5E1') + floor(540) + safe(210, 530, 1.25) + route([[320, 400], [390, 300], [450, 360]], C.navy) + phone(540, 370, 1.4, p) + doc(760, 500, 1.2, 5, 5, [1]) + coins(880, 540, 4, 1) + flag('id', 1100, 330, 0.9, 233) };
};
