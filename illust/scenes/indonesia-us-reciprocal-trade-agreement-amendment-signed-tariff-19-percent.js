module.exports = (L, a) => {
  const {C, hills, ground, skyline, doc, stamp, flag, palm, parcel} = L;
  return {
    sun: [1110, 130, 36],
    body: hills(470) + ground(520) +
      skyline('id', 150, 520, 1.0) + palm(380, 520, 0.9) +
      doc(600, 470, 1.1, -4, 5, [1]) + stamp(690, 300, 0.9) +
      parcel(780, 492, 0.9) +
      flag('id', 880, 320, 0.9, 222) + flag('us', 1020, 320, 0.9, 222),
  };
};
