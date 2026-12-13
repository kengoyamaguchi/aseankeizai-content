module.exports = (L, a) => {
  const {C, hills, ground, clouds, skyline, blocks, house, arrow, tag, sprout, flag} = L;
  return {
    sun: [1080, 120, 40],
    body: hills(450) + ground(530) + clouds([[600, 160, 0.9]]) +
      skyline('ph', 200, 530, 0.8, '#CBD5E1') +
      blocks(430, 530, [[0, 70, 230], [90, 60, 170], [170, 70, 260]], '#A3ADC4') +
      house(760, 530, 1.1, true) + sprout(870, 530, 1.1) +
      arrow(960, 400, 0.8, 'up', C.green) + flag('ph', 1080, 340, 0.8, 238),
  };
};
