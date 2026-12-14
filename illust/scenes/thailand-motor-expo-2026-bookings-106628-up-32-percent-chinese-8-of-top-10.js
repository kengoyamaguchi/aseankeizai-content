module.exports = (L, a) => {
  const {C, hills, skyline, ground, clouds, car, person, flag} = L;
  return {
    sun: [1080, 130, 46],
    body: hills(470) + skyline('th', 1010, 520, 0.85, '#D6C9B0') + ground(520) + clouds([[660, 160, 1]]) +
      car(170, 520, 1.0, C.navy) + car(430, 520, 1.0, C.teal, true) + car(690, 520, 1.0, C.red, true) +
      person(885, 520, 1.1, C.blue) + person(940, 520, 1.1, C.gold, C.red) + flag('th', 1130, 340, 0.85, 212),
  };
};
