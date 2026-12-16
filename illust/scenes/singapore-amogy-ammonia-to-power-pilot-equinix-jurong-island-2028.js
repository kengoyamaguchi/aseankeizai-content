module.exports = (L, a) => {
  const {C, skyline, floor, gasPlant, route, rack, bulb, flag} = L;
  return {
    sun: [1100, 120, 40],
    body: skyline('sg', 1000, 520, 1, '#C5D0DC') + floor(520) +
      gasPlant(110, 520, 1.1) + route([[300, 400], [420, 270], [540, 400]], C.teal, true) +
      rack(560, 520, 1.1) + rack(670, 520, 1.1) + bulb(880, 330, 1) +
      flag('sg', 1060, 320, 0.9, 222),
  };
};
