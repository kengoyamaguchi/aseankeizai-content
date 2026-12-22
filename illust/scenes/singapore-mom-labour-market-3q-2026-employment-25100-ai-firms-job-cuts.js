module.exports = (L, a) => {
  const {C, floor, skyline, person, brain, rack, doc, flag} = L;
  return {
    sun: [1080, 110, 40],
    body: skyline('sg', 760, 520, 0.85, '#CBD5E1') + floor(520) +
      person(140, 520, 1, C.navy) + person(220, 520, 1, '#5B6B85') + person(300, 520, 1, C.teal) +
      brain(470, 280, 0.9) +
      rack(560, 520, 0.9) +
      doc(400, 470, 0.8, -6, 4) +
      flag('sg', 1090, 330, 0.8, 237.5),
  };
};
