module.exports = (L, a) => {
  const {C, hills, ground, skyline, blocks, crane, person, palm, flag, doc} = L;
  return {
    sun: [1090, 130, 46],
    body: hills(470) + skyline('ph', 1000, 520, 0.7, '#D9D2C3') + ground(520) +
      flag('ph', 110, 300, 0.8, 275) +
      blocks(300, 520, [[0, 170, 110, '#E8DCC4'], [190, 170, 110, '#E8DCC4']], '#E8DCC4') +
      crane(720, 520, 0.9, C.gold) +
      person(860, 520, 1.0, C.blue) +
      person(910, 520, 0.85, C.red) +
      palm(1110, 520, 0.9),
  };
};
