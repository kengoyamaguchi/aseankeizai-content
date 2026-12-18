module.exports = (L, a) => {
  const {C, hills, ground, skyline, chip, rack, parcel, doc, flag} = L;
  return {
    sun: [1080, 130, 44],
    body: hills(520) + ground(520) + skyline('my', 160, 520, 0.9, '#CBD5E1') +
      rack(480, 520, 1.0) + chip(680, 450, 0.8) +
      doc(860, 520, 0.8, -4, 5) + parcel(330, 520, 0.8, '#D9C4A0') +
      flag('my', 1060, 300, 0.8, 275),
  };
};
