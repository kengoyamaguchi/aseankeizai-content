module.exports = (L, a) => {
  const {C, hills, ground, skyline, house, person, doc, stamp, coins, clouds} = L;
  return {
    sun: [1080, 130, 46],
    body: hills(470) + ground(500) + clouds([[640, 140, 1]]) +
      skyline('sg', 150, 500, 0.9, '#C5CDDB') +
      house(470, 520, 1.3, true) +
      person(660, 540, 1.1, C.navy) + person(720, 545, 0.75, C.red) + person(780, 540, 1.1, C.teal) +
      doc(930, 520, 1.1, -4, 5, [1, 3]) + stamp(1010, 520, 0.8) +
      coins(1110, 540, 5, 0.9),
  };
};
