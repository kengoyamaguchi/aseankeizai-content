module.exports = (L, a) => {
  const {C, hills, ground, bank, coins, shop, arrow, flag} = L;
  return {
    sun: [1040, 130, 52],
    body: hills(450) + ground(540) +
      bank(230, 540, 1.0) + coins(420, 540, 9, 1) + shop(560, 540, 1.1, C.gold) + coins(740, 540, 2, 1) +
      arrow(880, 400, 0.8, 'down', C.red) + flag('th', 1090, 340, 0.8, 250),
  };
};
