module.exports = (L, a) => {
  const {C, hills, ground, plane, parcel, chip, bars, clouds} = L;
  return {
    sun: [1090, 120, 44],
    body: clouds([[900, 130, 0.9]]) + hills(440, '#C5D0C0') + ground(500) +
      plane(560, 210, 1.7) + parcel(110, 550, 1.2, C.gold) + parcel(230, 550, 1.2, C.gold) + chip(430, 460, 1.1) +
      bars(760, 550, 240, [0.62, 0.86], [C.navy, C.red], 250),
  };
};
