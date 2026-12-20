module.exports = (L, a) => {
  const {C, hills, ground, sea, cship, barrier, parcel, stall, flag, doc, stamp} = L;
  return {
    sun: [1090, 130, 46],
    body: hills(440) + sea(440, [[150, 470, 60], [330, 485, 50]]) + ground(520) +
      cship(250, 505, 0.7, 1) +
      barrier(520, 520, 200) +
      stall(830, 520, 0.95, C.teal) +
      flag('ph', 1040, 330, 0.8, 237) +
      doc(780, 260, 0.6, -6, 4, [1]) + stamp(880, 220, 0.6),
  };
};
