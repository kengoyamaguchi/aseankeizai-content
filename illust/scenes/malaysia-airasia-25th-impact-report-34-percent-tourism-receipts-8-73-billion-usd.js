module.exports = (L, a) => {
  const {C, hills, ground, skyline, plane, palm, person, coins, route, clouds, flag} = L;
  return {
    sun: [1080, 120, 44],
    body: clouds([[700, 120, 0.8]]) + hills(520, '#B8C6D3') + ground(540, C.green) +
      skyline('my', 1020, 540, 0.85, '#C5D0C0') +
      route([[150, 300], [330, 150], [520, 230]], C.navy) +
      plane(560, 220, 1.0) +
      palm(170, 540, 1) +
      person(360, 540, 0.95, C.red) + person(430, 540, 0.95, C.blue) +
      coins(580, 540, 5, 0.9) +
      flag('my', 720, 320, 0.8, 275),
  };
};
