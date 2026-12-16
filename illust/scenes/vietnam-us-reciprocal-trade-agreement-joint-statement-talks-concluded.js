module.exports = (L, a) => {
  const {C, hills, ground, skyline, doc, stamp, parcel, flag, clouds} = L;
  return {
    sun: [1070, 120, 44],
    body: hills(450) + ground(540) + clouds([[430, 140, 0.9]]) +
      skyline('vn', 100, 540, 0.9) +
      flag('vn', 520, 300, 0.8, 300) + flag('us', 620, 300, 0.8, 300) +
      doc(820, 330, 1.1, -6, 5, [1, 3]) +
      stamp(990, 370, 1.2) +
      parcel(1040, 512, 1.0, C.gold) + parcel(1110, 512, 1.0, C.red),
  };
};
