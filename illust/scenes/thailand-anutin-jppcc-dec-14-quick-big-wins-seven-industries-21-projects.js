module.exports = (L, a) => {
  const {C, hills, ground, skyline, bank, person, factory, car, doc, flag, clouds} = L;
  return {
    sun: [1080, 120, 44],
    body: hills(450) + ground(500) + clouds([[700, 140, 1]]) +
      skyline('th', 130, 500, 0.9, '#D9C9A8') +
      bank(420, 500, 1.1) +
      person(600, 540, 1, C.navy) + person(660, 540, 1, C.red) +
      doc(780, 562, 0.9, -3, 5, [0, 2]) +
      factory(880, 500, 0.9, C.gold) + car(1080, 560, 0.8, C.blue) +
      flag('th', 245, 230, 0.8, 270),
  };
};
