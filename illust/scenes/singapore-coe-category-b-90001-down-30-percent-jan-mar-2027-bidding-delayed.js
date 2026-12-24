module.exports = (L, a) => {
  const {C, g, hills, ground, floor, sea, clouds, skyline, blocks, flag, factory, pylon, wire, gasPlant, bolt, train, track, crane, cship, plane, parcel, car, charger, bank, bars, tag, coins, safe, arrow, doc, stamp, warn, magnifier, barrier, rack, phone, person, shop, palm, house} = L;
  return {
    sun: [1060, 130, 44],
    body: hills(470) + ground(490) + skyline('sg', 760, 490, 0.9, '#CBD5E1') +
      bars(90, 490, 200, [0.98, 0.68], [C.gray, C.red], 230) +
      arrow(370, 320, 0.8, 'down', C.red) +
      car(560, 590, 1.3, C.navy) + car(890, 590, 0.95, C.teal) +
      doc(560, 330, 0.85, 5, 4, [1]) +
      flag('sg', 1100, 290, 0.8, 250),
  };
};
