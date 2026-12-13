module.exports = (L, a) => {
  const {C, hills, ground, person, parcel, route, stall, shop, flag, sprout} = L;
  return {
    sun: [1090, 125, 40],
    body: hills(450) + ground(500) +
      sprout(90, 460, 0.9) + person(170, 500, 1, C.dgreen, '#E8C27A') +
      parcel(260, 472, 0.9, '#C9A46A') +
      route([[300, 360], [520, 200], [740, 330]], C.gold, true) +
      shop(560, 500, 1.2, C.teal) +
      stall(860, 500, 0.9, C.red) +
      flag('id', 1040, 300, 0.9, 222),
  };
};
