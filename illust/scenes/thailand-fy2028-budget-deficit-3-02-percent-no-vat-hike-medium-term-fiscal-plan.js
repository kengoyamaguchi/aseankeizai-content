module.exports = (L, a) => {
  const {C, hills, ground, bank, coins, bars, arrow, tag, flag, clouds} = L;
  return {
    sun: [1060, 110, 42],
    body: hills(450) + ground(540) + clouds([[600, 130, 0.9]]) +
      bank(300, 540, 1.0) +
      coins(520, 540, 4, 1.2) +
      bars(640, 540, 150, [0.88, 0.74], [C.gray, C.navy], 200) +
      arrow(890, 300, 1.1, 'down', C.red) +
      tag(1040, 300, 0.85, 0) +
      flag('th', 1110, 360, 0.6, 300),
  };
};
