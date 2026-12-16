module.exports = (L, a) => {
  const {C, hills, ground, skyline, bank, bars, coins, flag, clouds} = L;
  return {
    sun: [1070, 110, 40],
    body: hills(450) + ground(540) + clouds([[520, 130, 0.9]]) +
      skyline('id', 100, 540, 0.9) +
      bank(560, 540, 0.9) +
      bars(740, 540, 120, [0.9, 0.8], [C.navy, C.gray], 200) +
      coins(960, 540, 5, 1.2) +
      flag('id', 1080, 330, 0.7, 300),
  };
};
