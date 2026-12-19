module.exports = (L, a) => {
  const {C, hills, ground, skyline, rack, brain, chip, person} = L;
  return {
    sun: [1110, 130, 40],
    body: hills(450, '#C9BFA8') + ground(500, '#D8C9A6') + skyline('vn', 960, 500, 0.9, '#B9AE98') +
      rack(150, 500, 1.0) + brain(450, 300, 0.8) + chip(680, 330, 0.7) + L.signal(1080, 240, 34, L.C.teal) +
      person(800, 500, 1.0, C.navy) + person(870, 500, 1.0, C.teal),
  };
};
