module.exports = (L, a) => {
  const {C, hills, ground, skyline, plane, doc, stamp, person, flag, clouds} = L;
  return {
    sun: [1080, 120, 44],
    body: hills(450) + ground(540) + clouds([[330, 170, 0.8]]) +
      skyline('th', 90, 540, 0.85) +
      plane(620, 190, 1.1) +
      doc(660, 480, 0.9, -6, 5) + stamp(760, 420, 0.9) +
      person(900, 540, 1, C.navy) +
      flag('th', 1080, 330, 0.7, 300),
  };
};
