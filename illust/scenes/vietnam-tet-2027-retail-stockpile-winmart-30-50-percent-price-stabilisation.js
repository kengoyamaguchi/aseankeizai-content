module.exports = (L, a) => {
  const {C, skyline, floor, shop, parcel, person, tag} = L;
  return {
    sun: [1090, 120, 44],
    body: skyline('vn', 1060, 540, 0.95, '#D3DBE5') + floor(540) + shop(110, 540, 1.4, C.red) +
      parcel(520, 540, 1.2, C.gold) + parcel(630, 540, 1.2, C.gold) + parcel(740, 540, 1.2, C.gold) +
      tag(850, 330, 1.1, 10) + person(860, 540, 1.1, C.navy) + person(950, 540, 1.1, C.teal),
  };
};
