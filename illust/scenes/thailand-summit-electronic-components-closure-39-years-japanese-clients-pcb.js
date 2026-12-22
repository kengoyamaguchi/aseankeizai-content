module.exports = (L, a) => {
  const {C, hills, ground, skyline, factory, barrier, chip, person, flag} = L;
  return {
    sun: [1040, 140, 46],
    body: hills(440) + ground(520) +
      skyline('th', 820, 520, 0.75) +
      factory(110, 520, 1.3, '#9AA3B5') +
      barrier(520, 520, 200) +
      chip(600, 290, 0.9) +
      person(760, 520, 0.9, C.navy) +
      flag('th', 1080, 330, 0.8, 237.5),
  };
};
