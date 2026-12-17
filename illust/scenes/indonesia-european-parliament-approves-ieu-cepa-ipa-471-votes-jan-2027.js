module.exports = (L, a) => {
  const {C, hills, ground, sea, cship, crane, parcel, doc, stamp, flag} = L;
  return {
    sun: [1080, 130, 44],
    body: hills(400) + sea(420, [[300, 470, 60], [620, 490, 50]]) + ground(520) +
      cship(240, 470, 0.85, 1) +
      crane(780, 520, 0.9, C.red) +
      parcel(640, 520, 0.9, '#D9C4A0') +
      doc(500, 250, 0.8, -6, 4, [1]) +
      stamp(590, 270, 0.8) +
      flag('id', 1080, 300, 0.8, 275),
  };
};
