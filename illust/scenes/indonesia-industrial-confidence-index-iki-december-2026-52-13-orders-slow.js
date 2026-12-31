module.exports = (L, a) => {
  const {C, g, floor, ground, hills, sea, skyline, blocks, house, person, coins, plane, palm, flag, doc, stamp, bank, board, arrow, car, phone, signal, factory, cship, shop, stall, magnifier, bulb, bars, safe, parcel, tag, route, crane, track, train, solar, pump, gavel, warn, rack, sprout, clouds, barrier, env, turbine, pylon, wire, gasPlant} = L;
  return { sun: [1060, 130, 50], body: hills(470) + ground(470) + factory(90, 530, 1.35) + car(480, 580, 1.2, C.navy) + bars(660, 530, 230, [0.85, 0.68, 0.55], [C.navy, C.teal, C.red], 210) + flag('id', 1040, 330, 1, 200) };
};
