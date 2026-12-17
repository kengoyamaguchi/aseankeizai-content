module.exports = (L, a) => {
  const {C, hills, ground, skyline, shop, parcel, bars, plane, person, flag, clouds} = L;
  return {
    sun: [1080, 130, 44],
    body: hills(450) + ground(540) + clouds([[560, 150, 0.8]]) +
      skyline('vn', 1000, 540, 0.65) +
      plane(760, 170, 0.9) +
      shop(90, 540, 1, C.teal) +
      parcel(380, 512, 1.1, C.gold) +
      parcel(470, 512, 0.9, C.red) +
      bars(560, 540, 160, [0.5, 0.82, 1], [C.gray, C.gray, C.teal], 220) +
      person(800, 540, 0.95, C.navy),
  };
};
