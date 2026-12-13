module.exports = (L, a) => {
  const {C, hills, ground, clouds, plane, route, skyline, palm, person, parcel, flag} = L;
  return {
    sun: [1080, 120, 40],
    body: hills(450) + ground(530) + clouds([[560, 170, 0.9], [900, 230, 0.7]]) +
      skyline('ph', 180, 530, 0.8, '#CBD5E1') + route([[300, 330], [620, 150], [960, 280]], C.navy, true) +
      plane(640, 210, 1.1) + palm(520, 530, 0.85) +
      person(700, 530, 0.85, C.navy) + parcel(800, 530, 1.0) +
      flag('ph', 1040, 340, 0.9, 211),
  };
};
