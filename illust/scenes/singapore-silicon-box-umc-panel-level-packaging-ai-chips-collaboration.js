module.exports = (L, a) => {
  const {C, hills, ground, skyline, chip, rack, brain, person, flag, route} = L;
  return {
    sun: [1070, 130, 44],
    body: hills(450) + ground(540) +
      skyline('sg', 880, 540, 0.75) +
      chip(260, 330, 1.1) +
      route([[370, 330], [450, 280], [520, 330]], C.teal, true) +
      chip(620, 330, 0.8) +
      rack(90, 540, 0.9) +
      brain(900, 260, 0.75) +
      person(480, 540, 0.95, C.navy) +
      flag('sg', 1090, 350, 0.8, 237.5),
  };
};
