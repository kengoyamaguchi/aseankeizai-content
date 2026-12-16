module.exports = (L, a) => {
  const {C, floor, skyline, factory, sprout, doc, flag} = L;
  return {
    sun: [1090, 120, 44],
    body: skyline('vn', 190, 540, 0.9, '#CBD5E1') + floor(540) +
      factory(400, 540, 1.1, '#7FBF8E') +
      sprout(670, 540, 1.3) +
      doc(860, 514, 0.85, 0, 4) +
      flag('vn', 975, 330, 0.8, 262) + flag('us', 1085, 330, 0.8, 262),
  };
};
