module.exports = (L, a) => {
  const {C, floor, skyline, chip, brain, doc, stamp, person} = L;
  return {
    sun: [1090, 120, 42],
    body: skyline('th', 1040, 540, 0.85, '#D3DBE5') + floor(540) +
      chip(330, 330, 1.0) +
      brain(600, 300, 0.7) +
      person(200, 540, 0.9, C.navy) +
      person(280, 540, 0.9, C.teal) +
      doc(560, 517, 0.8, -4, 5) +
      stamp(660, 480, 0.8),
  };
};
