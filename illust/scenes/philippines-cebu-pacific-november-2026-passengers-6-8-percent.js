module.exports = (L, a) => {
  const {C, hills, ground, skyline, plane, bars, arrow, person, flag, clouds} = L;
  return {
    sun: [1070, 110, 40],
    body: hills(450) + ground(540) + clouds([[300, 170, 0.8]]) +
      skyline('ph', 90, 540, 0.85) +
      plane(630, 200, 1.2) + plane(900, 300, 0.8) +
      bars(640, 540, 150, [0.77, 0.84], [C.gray, C.navy], 200) +
      arrow(900, 450, 0.9, 'up', C.teal) +
      person(1010, 540, 1, C.navy) +
      flag('ph', 1100, 330, 0.7, 300),
  };
};
