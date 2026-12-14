module.exports = (L, a) => {
  const {C, hills, ground, factory, house, doc, stamp, crane, flag} = L;
  return {
    sun: [1090, 130, 44],
    body: hills(450) + ground(530) +
      factory(90, 530, 1.0, '#E9B44C') + factory(300, 530, 0.85, '#7FC4BE') +
      house(520, 530, 1, true) + crane(700, 530, 1.0, C.navy) +
      doc(880, 530, 0.9, -5, 5, [2]) + flag('my', 1040, 250, 1, 280),
  };
};
