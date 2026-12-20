module.exports = (L, a) => {
  const {C, hills, ground, skyline, blocks, person, flag, sprout} = L;
  return {
    sun: [1090, 130, 46],
    body: hills(460) + skyline('sg', 1000, 530, 0.8, '#D9D2C3') + ground(530) +
      blocks(150, 530, [[0, 70, 200], [80, 60, 160], [150, 70, 230], [230, 60, 180]], '#A3ADC4') +
      [560, 620, 680, 740, 800, 860].map((x, i) => person(x, 545, 0.8, [C.navy, C.teal, C.gold, C.blue, C.red, C.navy][i])).join('') +
      flag('sg', 110, 320, 0.8, 262) +
      sprout(480, 530, 0.8),
  };
};
