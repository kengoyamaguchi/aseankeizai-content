module.exports = (L, a) => {
  const {C, skyline, hills, ground, factory, rack, bolt, bess, flag, parcel, chip} = L;
  return { sun: [1090, 110, 42], body: skyline('th', 560, 460, 0.7, '#D6C9B0') + ground(460, C.green) + ground(545, '#B9B2A5') +
    factory(70, 545, 1.4) + chip(500, 250, 0.7) + bolt(640, 250, 1.1, true) + rack(740, 545, 1.05) + rack(840, 545, 1.05) + rack(940, 545, 1.05) + flag('th', 1070, 290, 1, 255) };
};
