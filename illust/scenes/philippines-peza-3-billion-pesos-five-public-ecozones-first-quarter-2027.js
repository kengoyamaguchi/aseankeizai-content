module.exports = (L, a) => {
  const {C, hills, ground, factory, solar, crane, flag} = L;
  return {
    sun: [1090, 130, 44],
    body: hills(450) + ground(530) +
      factory(90, 530, 1.1, '#E9B44C') + factory(330, 530, 0.9, '#7FC4BE') +
      solar(540, 492, 150) + crane(800, 530, 1.1, C.navy) + flag('ph', 980, 250, 1, 280),
  };
};
