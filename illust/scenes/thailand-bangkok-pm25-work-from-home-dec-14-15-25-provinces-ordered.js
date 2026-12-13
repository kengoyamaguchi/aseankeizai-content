module.exports = (L, a) => {
  const {C, hills, ground, skyline, house, car, factory, person, clouds, warn} = L;
  return {
    top: '#E6DFD2', bot: '#D9CDB6',
    sun: [1060, 120, 44],
    body: hills(450) + ground(520) +
      skyline('th', 760, 520, 0.8, '#CFC3AE') +
      factory(60, 520, 1.1, '#E9B44C') +
      house(450, 520, 1, true) +
      car(1010, 520, 0.9, C.blue) +
      person(540, 520, 0.9, C.navy) +
      warn(300, 300, 0.8),
  };
};
