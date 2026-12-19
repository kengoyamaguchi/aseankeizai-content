module.exports = (L, a) => {
  const {C, hills, ground, track, train, crane, doc, coins, flag} = L;
  return {
    sun: [1090, 120, 42],
    body: hills(420, '#C9BFA8') + ground(470, '#D8C9A6') + track(560) +
      train(120, 560, 0.85, 5) + crane(820, 470, 0.8, C.gold) +
      doc(560, 440, 0.9, -5, 5, [2]) + coins(700, 470, 4, 0.8) +
      flag('id', 1060, 300, 0.8, 212),
  };
};
