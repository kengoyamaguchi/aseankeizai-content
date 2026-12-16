module.exports = (L, a) => {
  const {C, floor, skyline, factory, chip, doc, flag} = L;
  return {
    sun: [1090, 120, 46],
    body: skyline('vn', 800, 540, 1.0, '#CBD5E1') + floor(540) +
      factory(90, 540, 1.1, '#E9B44C') +
      chip(420, 420, 1.1, C.navy) + chip(560, 450, 0.8, C.teal) +
      doc(690, 512, 0.9, 0, 5) +
      flag('vn', 1040, 330, 0.9, 233),
  };
};
