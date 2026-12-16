module.exports = (L, a) => {
  const {C, hills, ground, skyline, shop, bell, route, flag, person} = L;
  return {
    sun: [1100, 130, 36],
    body: hills(470) + ground(520) +
      skyline('my', 140, 520, 0.95) +
      shop(300, 520, 1.1, C.red) + shop(500, 520, 1.1, C.red) + shop(700, 520, 1.1, C.red) +
      route([[360, 330], [560, 250], [760, 330]], C.navy) +
      bell(900, 250, 0.6) + person(900, 520, 0.9, C.teal) +
      flag('my', 1030, 330, 0.85, 224),
  };
};
