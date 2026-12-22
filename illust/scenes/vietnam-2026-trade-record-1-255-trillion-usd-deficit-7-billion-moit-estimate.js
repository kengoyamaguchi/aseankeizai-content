module.exports = (L, a) => {
  const {C, hills, ground, skyline, crane, parcel, chip, rack, flag} = L;
  return {
    sun: [1060, 130, 50],
    body: hills(430) + ground(510) +
      skyline('vn', 760, 510, 0.8) +
      crane(130, 510, 1) +
      parcel(330, 510, 1, C.gold) + parcel(410, 510, 1, C.red) +
      chip(560, 300, 1) +
      rack(600, 510, 0.9) +
      flag('vn', 1080, 300, 0.8, 262.5),
  };
};
