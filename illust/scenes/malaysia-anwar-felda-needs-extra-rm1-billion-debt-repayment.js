module.exports = (L, a) => {
  const {C, hills, ground, house, coins, doc, flag} = L;
  return {
    sun: [1090, 120, 42],
    body: hills(520) + ground(520, C.green) +
      house(110, 520, 0.9) + house(250, 520, 0.75) + house(400, 520, 0.9) +
      coins(600, 520, 4, 1.0) + coins(680, 520, 6, 1.0) + doc(860, 440, 0.85, 6, 5) +
      flag('my', 1060, 300, 0.8, 275),
  };
};
