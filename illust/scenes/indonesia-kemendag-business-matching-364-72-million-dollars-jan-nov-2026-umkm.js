module.exports = (L, a) => {
  const {C, hills, ground, clouds, person, parcel, doc, stamp, route, plane, flag} = L;
  return {
    sun: [1060, 130, 46],
    body: hills(450) + ground(530) + clouds([[620, 140, 0.8]]) +
      parcel(90, 530, 1.0) + parcel(170, 530, 0.85) +
      person(280, 530, 0.95, C.navy) + person(400, 530, 0.95, C.teal, C.gold) +
      doc(520, 300, 1.0, -6, 5, [1]) + stamp(600, 380, 0.8) +
      route([[640, 420], [760, 230], [900, 300]], C.navy, true) + plane(820, 200, 0.9) +
      flag('id', 1040, 340, 0.9, 211),
  };
};
