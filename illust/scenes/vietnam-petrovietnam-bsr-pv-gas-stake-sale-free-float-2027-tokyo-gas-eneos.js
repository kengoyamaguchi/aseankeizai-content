module.exports = (L, a) => {
  const {C, hills, ground, gasPlant, factory, pie, doc, flag, clouds} = L;
  return {
    sun: [1060, 130, 40],
    body: hills(440) + ground(540) + clouds([[620, 110, 0.7]]) +
      gasPlant(180, 540, 1.1) + factory(420, 540, 1.0) +
      pie(760, 330, 90, 0.9, C.red) +
      doc(930, 300, 1, 6, 5, [1, 3]) +
      flag('vn', 1060, 360, 0.8, 225),
  };
};
