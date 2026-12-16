module.exports = (L, a) => {
  const {C, hills, ground, skyline, blocks, bars, person, flag} = L;
  return {
    sun: [1080, 120, 44],
    body: hills(450) + ground(540) +
      skyline('my', 110, 540, 0.85) +
      blocks(380, 540, [[0, 60, 150], [70, 50, 200], [130, 60, 120]], '#A3ADC4') +
      bars(680, 540, 160, [0.8, 1.0], [C.gray, C.navy], 220) +
      person(920, 540, 1, C.navy, C.gold) +
      flag('my', 1060, 330, 0.7, 300),
  };
};
