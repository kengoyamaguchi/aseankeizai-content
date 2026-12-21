module.exports = (L, a) => {
  const {C, hills, ground, skyline, cship, crane, doc, stamp, barrier, flag, sea} = L;
  return {
    sun: [1080, 130, 42],
    body: hills(430) + sea(470, [[120, 500, 60], [420, 520, 50]]) + ground(540) +
      cship(260, 470, 0.9, 1) +
      crane(620, 540, 0.9) +
      skyline('id', 760, 540, 0.8) +
      barrier(380, 540, 180) +
      doc(950, 470, 0.9, -6, 5, [1]) + stamp(1030, 520, 0.7) +
      flag('id', 1090, 250, 0.8, 360),
  };
};
