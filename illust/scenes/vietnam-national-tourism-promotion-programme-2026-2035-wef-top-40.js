module.exports = (L, a) => {
  const {C, ground, skyline, plane, palm, person, route, clouds, flag} = L;
  return {
    sun: [980, 130, 45],
    top: '#E6EEF5', bot: '#F3E6D2',
    body: clouds([[600, 120, 1], [820, 200, 0.8]]) +
      route([[180, 330], [480, 160], [820, 260]], C.gold, true) + plane(560, 190, 0.9) +
      ground(540, '#E3D3B1') +
      skyline('vn', 660, 540, 1.0, C.navy) +
      palm(150, 540, 1.1) + palm(300, 540, 0.9) +
      person(420, 540, 0.9, C.red) + person(500, 540, 0.85, C.teal) +
      flag('vn', 1040, 330, 0.8, 262.5),
  };
};
