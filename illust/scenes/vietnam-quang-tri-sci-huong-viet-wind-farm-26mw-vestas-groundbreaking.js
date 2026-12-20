module.exports = (L, a) => {
  const {C, hills, ground, turbine, pylon, wire, person, flag} = L;
  return {
    sun: [1090, 130, 44],
    body: hills(440) + ground(540) +
      turbine(560, 540, 0.9) + turbine(740, 540, 1.15) + turbine(930, 540, 0.95) +
      pylon(1090, 540, 0.75) +
      person(330, 540, 0.95, C.navy, '#FFFFFF') + person(390, 540, 0.9, C.teal, '#FFFFFF') +
      flag('vn', 150, 320, 0.9, 244),
  };
};
