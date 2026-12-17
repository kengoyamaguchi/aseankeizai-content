module.exports = (L, a) => {
  const {C, hills, ground, skyline, factory, doc, stamp, parcel, shop, route} = L;
  return {
    sun: [1080, 130, 44],
    body: hills(520) + ground(520) + skyline('my', 900, 520, 0.9, '#CBD5E1') +
      factory(90, 520, 1.1, C.gold) +
      parcel(420, 520, 1.0, '#D9C4A0') +
      route([[480, 430], [600, 360], [720, 430]], C.navy, true) +
      shop(760, 520, 1.0, C.teal) +
      doc(560, 280, 0.8, -6, 4, [1]) +
      stamp(640, 290, 0.8),
  };
};
