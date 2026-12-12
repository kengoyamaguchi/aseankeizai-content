module.exports = (L, a) => {
  const {C, hills, ground, clouds, factory, skyline, coins, route, flag} = L;
  return {
    sun: [1090, 120, 44],
    body: hills(480) + clouds([[600, 110, 0.9]]) + ground(540) +
      factory(90, 540, 1.1, C.gold) +
      flag('vn', 380, 330, 0.8, 262.5) +
      coins(560, 540, 7, 1.1) +
      skyline('th', 800, 540, 0.9, '#B9C6D6') +
      flag('th', 1070, 330, 0.8, 262.5) +
      route([[300, 290], [650, 150], [900, 300]], C.gold, true),
  };
};
