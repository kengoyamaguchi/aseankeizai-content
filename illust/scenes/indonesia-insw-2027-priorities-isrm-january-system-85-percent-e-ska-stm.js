module.exports = (L, a) => {
  const {C, hills, ground, skyline, crane, parcel, magnifier, doc, stamp, flag} = L;
  return {
    sun: [1090, 125, 40],
    body: hills(450) + ground(500) +
      skyline('id', 880, 500, 0.75, '#C9D3DF') +
      crane(170, 500, 1.2, C.navy) +
      parcel(340, 472, 1, '#C9A46A') + parcel(430, 472, 1, '#B98F55') +
      magnifier(560, 300, 0.9) +
      doc(740, 470, 0.85, -4, 5, [2]) + stamp(810, 380, 0.7) +
      flag('id', 1060, 300, 0.9, 222),
  };
};
