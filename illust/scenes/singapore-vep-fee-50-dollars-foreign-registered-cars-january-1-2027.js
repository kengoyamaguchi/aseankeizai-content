module.exports = (L, a) => {
  const {C, g, frame, sea, ground, hills, clouds, floor, plane, waves, skyline, blocks, bank, board, arrow, coins, note, tag, safe, bars, doc, stamp, gavel, chip, rack, car, charger, phone, person, shop, house, factory, palm, thermo, magnifier, barrier, track, train, flag, route, turbine, bulb, brain} = L;
  const gate = g(640, 500, 1, `<rect x="0" y="-250" width="16" height="250" fill="${C.navy}"/><rect x="300" y="-250" width="16" height="250" fill="${C.navy}"/><rect x="-20" y="-272" width="356" height="34" rx="6" fill="${C.blue}"/><circle cx="80" cy="-226" r="11" fill="${C.gold}"/><circle cx="236" cy="-226" r="11" fill="${C.gold}"/>`);
  return { sun: [560, 130, 44], body: skyline('sg', 1010, 440, 0.8, '#C5D0DC') + sea(440, [[90, 470, 60], [420, 474, 70]]) + ground(490, '#B5BDCB') + gate + car(200, 580, 1.15, C.red) + car(520, 580, 1.05, C.blue) + coins(960, 575, 5, 1.1) + coins(1040, 575, 8, 1.1) + flag('sg', 1110, 330, 0.8, 200) };
};
