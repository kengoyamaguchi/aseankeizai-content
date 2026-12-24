module.exports = (L, a) => {
  const {C, hills, ground, sea, cship, crane, palm, parcel, flag} = L;
  return {
    sun: [1070, 130, 44],
    body: hills(420) + sea(420, [[600, 460, 70], [900, 470, 60]]) +
      cship(760, 470, 1, 1) +
      ground(500) +
      crane(440, 500, 0.85, C.blue) +
      palm(120, 500, 1) + palm(240, 500, 0.8) +
      parcel(330, 500, 1, C.gold) +
      flag('id', 1090, 300, 0.75, 267),
  };
};
