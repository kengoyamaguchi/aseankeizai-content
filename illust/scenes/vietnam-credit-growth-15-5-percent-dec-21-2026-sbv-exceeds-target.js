module.exports = (L, a) => {
  const {C, hills, ground, skyline, bank, coins, factory, arrow, flag} = L;
  return {
    sun: [1080, 130, 44],
    body: hills(510) + ground(510) + skyline('vn', 880, 510, 0.9, '#CBD5E1') +
      bank(200, 510, 1.1) +
      coins(480, 510, 7, 1.1) +
      arrow(560, 260, 0.6, 'up', C.red) +
      factory(640, 510, 0.9, C.gold) +
      flag('vn', 1090, 320, 0.8, 237),
  };
};
