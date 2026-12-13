module.exports = (L, a) => {
  const {C, hills, ground, clouds, palm, factory, parcel, person, route, flag} = L;
  return {
    sun: [1060, 130, 46],
    body: hills(450) + ground(530) + clouds([[600, 150, 0.9], [840, 110, 0.7]]) +
      palm(60, 530, 1.0) + palm(185, 530, 0.8) + palm(300, 530, 0.95) +
      factory(420, 530, 1.0) + route([[600, 380], [720, 260], [860, 360]], C.navy, true) +
      parcel(720, 530, 1.0) + parcel(790, 530, 0.85) + person(880, 530, 0.9, C.navy, C.gold) +
      flag('vn', 1040, 340, 0.9, 211),
  };
};
