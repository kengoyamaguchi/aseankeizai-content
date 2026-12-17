module.exports = (L, a) => {
  const {C, hills, ground, bank, coins, bars, house, flag} = L;
  return {
    sun: [1040, 130, 52],
    body: hills(450) + ground(540) +
      bank(290, 540, 1.0) + coins(520, 540, 6, 1) +
      bars(660, 540, 160, [0.62, 1.0], [C.blue, C.gold], 200) +
      house(960, 540, 1.0, true) + flag('sg', 1090, 340, 0.8, 250),
  };
};
