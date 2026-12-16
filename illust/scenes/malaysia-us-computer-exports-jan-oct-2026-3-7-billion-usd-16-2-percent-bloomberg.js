module.exports = (L, a) => {
  const {C, floor, skyline, rack, parcel, plane, flag} = L;
  return {
    sun: [1090, 120, 44],
    body: skyline('my', 230, 540, 1.0, '#C5D0C0') + floor(540) +
      rack(560, 540, 1.1) + rack(660, 540, 1.1) +
      parcel(790, 540, 0.9, C.gold) +
      plane(880, 210, 1.1) +
      flag('my', 1090, 330, 0.9, 233),
  };
};
