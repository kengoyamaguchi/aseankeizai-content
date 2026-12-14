module.exports = (L, a) => {
  const {C, hills, skyline, ground, factory, car, parcel, route} = L;
  return {
    sun: [1080, 130, 44],
    body: hills(470) + skyline('my', 1010, 530, 0.8, '#D6C9B0') + ground(530) +
      factory(80, 530, 1.2, '#E9B44C') + car(470, 530, 1.0, C.navy) + car(720, 530, 1.0, C.red) +
      parcel(905, 530, 1, C.gold) + route([[420, 330], [640, 170], [860, 300]], C.navy, true),
  };
};
