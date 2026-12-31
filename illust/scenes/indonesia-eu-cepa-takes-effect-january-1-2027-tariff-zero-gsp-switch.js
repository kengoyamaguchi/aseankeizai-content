module.exports = (L, a) => {
  const {C, g, floor, ground, hills, sea, skyline, blocks, house, person, coins, plane, palm, flag, doc, stamp, bank, board, arrow, car, phone, signal, factory, cship, shop, stall, magnifier, bulb, bars, safe, parcel, tag, route, crane, track, train, solar, pump, gavel, warn, rack, sprout, clouds, barrier, env, turbine, pylon, wire, gasPlant, charger} = L;
  return { sun: [1070, 120, 48], body: skyline('id', 930, 470, 0.8, '#C3CEDA') + ground(470, '#C9CDBE', 520) + sea(520, [[100, 600, 60], [620, 605, 70], [1040, 600, 60]]) + crane(120, 470, 1.6) + parcel(300, 448, 0.8) + parcel(375, 448, 0.8) + cship(640, 540, 1, 1) + doc(560, 330, 0.9, -4, 5, [1, 3]) + stamp(700, 300, 1) + flag('id', 1070, 300, 1, 170) };
};
