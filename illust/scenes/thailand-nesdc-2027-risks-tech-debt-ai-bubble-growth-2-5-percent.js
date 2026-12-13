module.exports = (L, a) => {
  const {C, ground, skyline, board, rack, warn, brain, flag} = L;
  return {
    sun: [1100, 120, 40],
    body: ground(500) +
      skyline('th', 860, 500, 0.75, '#C9D3DF') +
      board(90, 150, 380, 230, [0.48, 0.55, 0.5, 0.56, 0.54], C.navy) +
      rack(520, 500, 1) + rack(620, 500, 1) +
      warn(790, 215, 0.85) + brain(960, 200, 0.75) +
      flag('th', 1080, 330, 0.8, 212.5),
  };
};
