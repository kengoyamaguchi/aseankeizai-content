module.exports = (L, a) => {
  const {C, hills, ground, skyline, plane, route, doc, person, flag} = L;
  return {
    sun: [1090, 130, 42],
    body: hills(440) + ground(500) +
      skyline('sg', 640, 500, 0.85, '#C9D3DF') +
      route([[120, 330], [520, 120], [960, 250]], C.gold, true) +
      plane(330, 230, 1.0) +
      person(150, 500, 1, C.navy) + person(220, 500, 1, C.teal) +
      doc(470, 480, 0.8, -5, 5, [1]) +
      flag('sg', 1040, 300, 0.9, 222),
  };
};
