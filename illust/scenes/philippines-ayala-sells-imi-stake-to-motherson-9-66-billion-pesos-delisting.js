module.exports = (L, a) => {
  const {C, hills, ground, skyline, factory, chip, route, person, doc, stamp, flag} = L;
  return {
    sun: [1070, 130, 44],
    body: hills(450) + ground(540) +
      skyline('ph', 900, 540, 0.75) +
      factory(70, 540, 1.3) +
      chip(470, 300, 0.85) +
      route([[300, 380], [470, 440], [640, 360]], C.red, true) +
      person(640, 540, 0.95, C.navy) +
      doc(820, 340, 0.8, 4, 4, [0]) +
      stamp(890, 330, 0.8) +
      flag('ph', 1080, 330, 0.8, 262.5),
  };
};
