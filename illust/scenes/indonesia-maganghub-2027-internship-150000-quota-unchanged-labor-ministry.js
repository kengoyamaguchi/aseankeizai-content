module.exports = (L, a) => {
  const {C, g, frame, sea, ground, hills, clouds, floor, plane, waves, skyline, blocks, bank, board, arrow, coins, note, tag, safe, bars, doc, stamp, gavel, chip, rack, car, charger, phone, person, shop, house, factory, palm, thermo, magnifier, barrier, track, train, flag, route, turbine, bulb, brain} = L;
  let q = ''; [[110, C.teal], [175, C.gold], [240, C.blue], [305, C.teal], [370, C.red], [435, C.blue]].forEach(([x, c]) => { q += person(x, 580, 1.15, c); });
  const door = g(640, 520, 1, `<rect x="0" y="-300" width="260" height="300" fill="#EFE6D3" stroke="${C.navy}" stroke-width="5"/>` + [0,1,2,3,4,5,6,7].map(i => `<rect x="${24 + (i % 4) * 56}" y="${-272 + Math.floor(i / 4) * 62}" width="38" height="40" rx="3" fill="${C.gold}"/>`).join('') + `<rect x="92" y="-120" width="76" height="120" fill="${C.navy}"/>`);
  return { sun: [540, 140, 44], body: skyline('id', 1000, 520, 0.9, '#CBD5E1') + ground(520, '#C9B68A') + door + q + route([[480, 500], [540, 430], [610, 480]], C.navy) + person(950, 580, 1.15, C.navy, C.gold) + flag('id', 1100, 320, 0.9, 222) };
};
