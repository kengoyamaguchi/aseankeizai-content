module.exports = (L, a) => {
  const {C, hills, skyline, ground, rack, brain, solar, flag, clouds} = L;
  return {
    sun: [1090, 130, 44],
    body: hills(470) + skyline('sg', 960, 530, 0.8, '#D3DBE5') + ground(530) + clouds([[720, 150, 0.9]]) +
      solar(110, 530, 200) + rack(430, 530, 1) + rack(530, 530, 1) + rack(630, 530, 1) +
      brain(540, 230, 1) + flag('sg', 790, 330, 0.85, 235),
  };
};
