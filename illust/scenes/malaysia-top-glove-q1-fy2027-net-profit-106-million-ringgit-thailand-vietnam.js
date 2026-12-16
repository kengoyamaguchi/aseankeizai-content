module.exports = (L, a) => {
  const {C, hills, ground, skyline, factory, parcel, bars, person, flag, clouds} = L;
  return {
    sun: [1070, 130, 44],
    body: hills(450) + ground(540) + clouds([[600, 140, 0.9]]) +
      skyline('my', 960, 540, 0.7) +
      factory(70, 540, 1.3) +
      factory(320, 540, 1) +
      parcel(560, 512, 1.1, C.gold) +
      bars(680, 540, 150, [0.35, 1], [C.gray, C.teal], 220) +
      person(900, 540, 0.95, C.navy) +
      flag('my', 1080, 330, 0.8, 262.5),
  };
};
