module.exports = (L, a) => {
  const {C, hills, ground, skyline, plane, barrier, person, doc, stamp, flag} = L;
  return {
    sun: [1080, 130, 44],
    body: hills(520) + ground(520) + skyline('vn', 120, 520, 0.8, '#CBD5E1') +
      plane(760, 170, 1.0) +
      barrier(400, 420, 260) + person(720, 520, 0.9, C.navy) +
      doc(820, 520, 0.8, -4, 5) +
      flag('vn', 1060, 300, 0.8, 275),
  };
};
