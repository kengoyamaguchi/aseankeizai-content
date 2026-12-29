module.exports = (L, a) => {
  const {C, g, frame, sea, ground, hills, clouds, floor, plane, waves, skyline, blocks, bank, board, arrow, coins, note, tag, safe, bars, doc, stamp, gavel, chip, rack, car, charger, phone, person, shop, house, factory, palm, thermo, magnifier, barrier, track, train, flag, route, turbine, bulb, brain} = L;
  const drop = g(250, 400, 1, `<path d="M0 -120 C40 -60 66 -26 66 12 A66 66 0 0 1 -66 12 C-66 -26 -40 -60 0 -120 Z" fill="${C.teal}"/><path d="M-26 30 C-30 -10 0 -32 34 -34 C34 6 12 34 -26 30 Z M-26 30 L10 -8" fill="#DCEFD8" stroke="#FFFFFF" stroke-width="4"/>`);
  return { sun: [1090, 120, 44], body: clouds([[560, 170, 0.9], [900, 250, 0.8]]) + skyline('sg', 950, 520, 0.95, '#C5D0DC') + ground(520, '#C3C9D6') + drop + route([[340, 390], [420, 330], [480, 290]], C.navy) + plane(630, 270, 1.6) + person(480, 580, 1.2, C.navy) + person(570, 580, 1.2, C.red) + coins(700, 580, 3, 1.1) + flag('sg', 1100, 330, 0.85, 224) };
};
