module.exports = (L, a) => {
  const {C, hills, ground, skyline, house, crane, blocks} = L;
  return {
    sun: [1060, 130, 52],
    body: hills(530) + ground(530, C.green) +
      skyline('sg', 330, 530, 0.9, '#B7C4D6') +
      house(640, 530, 1.1, false) + house(790, 530, 1.1, true) +
      crane(940, 530, 1.2, C.red) +
      blocks(1050, 530, [[0, 60, 170], [70, 50, 120]], '#A3ADC4'),
  };
};
