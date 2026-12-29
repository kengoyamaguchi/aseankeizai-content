module.exports = (L, a) => {
  const {C, skyline, floor, plane, pump, bars, arrow, person, clouds} = L;
  return {
    sun: [1090, 120, 46],
    body: clouds([[560, 130, 0.8], [900, 220, 0.6]]) + skyline('ph', 1010, 540, 0.9, '#CBD5E1') + floor(540) +
      plane(640, 210, 1.3) + pump(150, 540, 1.1) +
      bars(330, 540, 320, [0.95, 0.77, 0.65, 0.59], [C.navy, C.navy, C.navy, C.red], 240) +
      arrow(730, 420, 0.8, 'down', C.red) + person(850, 540, 1.1, C.navy) + person(930, 540, 1.1, C.teal),
  };
};
