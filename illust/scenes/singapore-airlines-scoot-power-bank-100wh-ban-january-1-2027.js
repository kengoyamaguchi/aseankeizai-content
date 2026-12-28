module.exports = (L, a) => {
  const {C, skyline, floor, plane, barrier, person, g} = L;
  const cell = (x, s, c) => g(x, 540, s, `<rect x="-42" y="-150" width="84" height="150" rx="14" fill="${c}"/><rect x="-16" y="-160" width="32" height="12" rx="3" fill="#5B6B85"/><path d="M8 -116 L-18 -70 H-2 L-8 -34 L18 -82 H2 Z" fill="#FFFFFF"/>`);
  return {
    sun: [1090, 120, 44],
    body: skyline('sg', 1000, 540, 0.95, '#C9D3E0') + floor(540) + plane(640, 190, 1.6) +
      cell(130, 0.8, C.teal) + cell(290, 1.5, C.red) + barrier(420, 455, 260) + person(800, 540, 1.2, C.navy),
  };
};
