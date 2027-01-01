module.exports = (L, a) => {
  const {C, g, floor, ground, hills, sea, skyline, blocks, house, person, coins, plane, palm, flag, doc, stamp, bank, board, arrow, car, phone, signal, factory, cship, shop, stall, magnifier, bulb, bars, safe, parcel, tag, route, crane, track, train, solar, pump, gavel, warn, rack, sprout, clouds, barrier, env, turbine, pylon, wire, gasPlant, charger, chip, pie, note, tower} = L;
  return { sun: [1070, 120, 48], body: ground(500, '#C9CDBE') + person(150, 580, 1.2, C.navy) + person(225, 580, 1.2, C.teal) + person(300, 580, 1.2, C.gold) + route([[330,400],[450,270],[560,390]], C.red) + safe(620, 580, 1.15) + coins(790, 580, 5, 1.2) + doc(930, 520, 1.05, 5, 5) + flag('th', 1080, 340, 1, 240) };
};
