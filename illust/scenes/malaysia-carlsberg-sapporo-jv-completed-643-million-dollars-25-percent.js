module.exports = (L, a) => {
  const {C, hills, ground, skyline, factory, train, track, pie, flag, coins} = L;
  return {
    sun: [1080, 130, 46],
    body: hills(500) + ground(500) + skyline('my', 860, 500, 0.9, '#CBD5E1') +
      factory(80, 500, 1.15, C.gold) +
      pie(560, 270, 90, 0.25, C.red) +
      coins(420, 500, 5, 1) +
      flag('my', 1080, 300, 0.8, 250),
  };
};
