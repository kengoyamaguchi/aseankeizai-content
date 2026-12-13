module.exports = (L, a) => {
  const {C, hills, ground, factory, flag, plane, doc, stamp, skyline, chip} = L;
  return {
    sun: [1080, 130, 44],
    body: hills(450) + ground(480) +
      skyline('vn', 960, 480, 0.8, '#C9D3DF') +
      factory(80, 480, 1.2, '#BFE3C9') +
      plane(640, 190, 1.2) +
      doc(500, 470, 0.9, -4, 5, [1]) + stamp(580, 380, 0.8) +
      flag('vn', 330, 270, 0.9, 210),
  };
};
