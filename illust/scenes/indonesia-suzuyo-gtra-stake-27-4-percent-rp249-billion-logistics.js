module.exports = (L, a) => {
  const {C, hills, ground, blocks, parcel, route, car, flag, skyline} = L;
  return {
    sun: [1100, 130, 40],
    body: hills(440, '#C9BFA8') + skyline('id', 1000, 500, 0.6, '#D3DBE5') + ground(500, '#D8C9A6') +
      blocks(80, 500, [[0, 220, 150, C.navy], [230, 120, 110, C.blue]], C.navy) +
      parcel(470, 500, 1, C.gold) + parcel(545, 500, 1, C.gold) +
      route([[600, 420], [700, 340], [800, 420]], C.red, true) +
      car(880, 560, 1.1, C.red) + car(640, 610, 0.9, C.teal) +
      flag('id', 1080, 300, 0.8, 250),
  };
};
