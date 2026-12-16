module.exports = (L, a) => {
  const {C, hills, ground, clouds, skyline, crane, parcel, doc, stamp, magnifier, flag} = L;
  return {
    sun: [1050, 120, 46],
    body: hills(450, '#A8B9C9') + ground(540) + clouds([[640, 160, 0.8]]) +
      skyline('id', 200, 540, 0.9) + crane(520, 540, 1.0) + parcel(640, 540, 1.2) + parcel(730, 540, 1.0, C.gold) +
      doc(900, 520, 0.9, -4, 5, [2]) + magnifier(1010, 340, 0.8) + flag('id', 1110, 310, 0.75, 306.7),
  };
};
