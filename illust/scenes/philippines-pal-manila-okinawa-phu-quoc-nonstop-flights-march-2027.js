module.exports = (L, a) => {
  const {C, hills, ground, sea, plane, palm, route, clouds, skyline, flag} = L;
  return {
    sun: [1070, 130, 44],
    body: hills(440) + sea(470, [[520, 520, 70], [760, 560, 90]]) + ground(580) +
      clouds([[620, 140, 0.8]]) +
      skyline('ph', 80, 580, 0.8) +
      route([[300, 330], [600, 200], [930, 300]], C.navy, true) +
      plane(600, 240, 1.0) +
      palm(980, 580, 1.0) + palm(1060, 580, 0.8) +
      flag('ph', 250, 400, 0.7, 257),
  };
};
