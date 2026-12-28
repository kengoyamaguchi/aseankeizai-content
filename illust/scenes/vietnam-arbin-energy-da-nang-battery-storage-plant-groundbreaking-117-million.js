module.exports = (L, a) => {
  const {C, hills, ground, factory, bess, solar, person, flag, bolt} = L;
  return {
    sun: [1090, 120, 44],
    body: hills(440, '#C9D6C4') + ground(520) + factory(90, 540, 1.2, '#E9B44C') +
      bess(430, 540, 1.2) + bess(640, 540, 1.2) + bolt(620, 260, 1.1, true) +
      person(880, 540, 1.1, C.navy, C.gold) + person(960, 540, 1.1, C.red, C.gold) + flag('vn', 1060, 300, 1.2, 200),
  };
};
