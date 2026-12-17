module.exports = (L, a) => {
  const {C, hills, ground, skyline, crane, factory, doc, stamp, turbine, flag, clouds} = L;
  return {
    sun: [1070, 130, 44],
    body: hills(450) + ground(540) + clouds([[700, 140, 0.8]]) +
      skyline('vn', 520, 540, 0.7) +
      crane(140, 540, 1.2, C.red) +
      factory(260, 540, 1) +
      doc(620, 350, 0.85, -4, 5, [1, 3]) +
      stamp(700, 340, 0.85) +
      turbine(880, 540, 0.8) +
      flag('vn', 1090, 330, 0.8, 262.5),
  };
};
