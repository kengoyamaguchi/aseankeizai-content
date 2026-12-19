module.exports = (L, a) => {
  const {C, hills, ground, sea, cship, crane, factory, bars, arrow, flag} = L;
  return {
    sun: [1070, 130, 44],
    body: hills(430) + sea(470, [[300, 520, 60], [520, 560, 80]]) + ground(560) +
      factory(30, 560, 0.85) +
      cship(480, 520, 0.9, 1) +
      crane(800, 560, 0.85) +
      bars(920, 560, 120, [0.62, 0.78], [C.gray, C.teal], 220) +
      arrow(960, 250, 0.8, 'up', C.teal) +
      flag('vn', 1090, 360, 0.7, 286),
  };
};
