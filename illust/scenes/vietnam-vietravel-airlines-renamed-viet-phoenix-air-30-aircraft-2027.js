module.exports = (L, a) => {
  const {C, hills, ground, skyline, plane, bars, flag} = L;
  return {
    sun: [1090, 120, 40],
    body: hills(450) + ground(540) +
      skyline('vn', 70, 540, 0.85) +
      plane(520, 230, 1.1) + plane(820, 140, 0.6) +
      bars(700, 540, 220, [0.25, 1], [C.gray, C.navy], 200) +
      flag('vn', 1040, 340, 0.8, 250),
  };
};
