module.exports = (L, a) => {
  const {C, sea, ground, crane, cship, turbine, parcel, flag, clouds} = L;
  return {
    sun: [600, 110, 40],
    top: '#E9EEF5', bot: '#F3E9D8',
    body: clouds([[330, 200, 1]]) + sea(330, [[460, 380, 70], [700, 440, 90], [980, 395, 60], [560, 470, 70]]) +
      turbine(950, 500, 0.7) + turbine(1085, 500, 0.7) + cship(620, 420, 1.1, 1) +
      ground(500, C.lgray) +
      crane(260, 500, 1.2, C.red) + parcel(430, 570, 1.0, C.gold) + parcel(500, 575, 0.9, C.teal) +
      flag('ph', 110, 330, 0.8, 212.5),
  };
};
