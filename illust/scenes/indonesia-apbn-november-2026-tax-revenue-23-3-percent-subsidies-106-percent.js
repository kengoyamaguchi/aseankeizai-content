module.exports = (L, a) => {
  const {C, hills, ground, skyline, bank, doc, coins, pump, flag} = L;
  return {
    sun: [1090, 130, 44],
    body: hills(450) + skyline('id', 760, 530, 0.7, '#D6C9B0') + ground(530) +
      bank(175, 530, 1.0) + doc(430, 530, 1, -4, 5, [1, 3]) + coins(600, 530, 6, 1.1) +
      pump(820, 530, 1) + flag('id', 1000, 250, 1, 280),
  };
};
