module.exports = (L, a) => {
  const {C, skyline, floor, flag, doc, stamp, person} = L;
  return {
    sun: [1090, 120, 44],
    body: skyline('my', 960, 540, 1.0, '#C5D0C0') + floor(540) + flag('my', 100, 260, 1.4, 200) +
      doc(400, 470, 1.4, -3, 6, [1, 3]) + stamp(560, 520, 1.1) +
      person(700, 540, 1.1, C.navy) + person(780, 540, 1.1, C.red) + person(860, 540, 1.1, C.gold),
  };
};
