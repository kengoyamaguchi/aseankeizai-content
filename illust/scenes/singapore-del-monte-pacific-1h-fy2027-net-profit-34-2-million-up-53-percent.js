module.exports = (L, a) => {
  const {C, g, hills, ground, factory, skyline, bars, coins} = L;
  const pine = (x, y, s) => g(x, y, s,
    `<path d="M-8 -70 L-22 -112 L-6 -94 L0 -124 L6 -94 L22 -112 L8 -70 Z" fill="${C.dgreen}"/>` +
    `<ellipse cx="0" cy="-36" rx="25" ry="36" fill="${C.gold}"/>` +
    `<path d="M-18 -56 L18 -16 M-22 -40 L12 -4 M-8 -66 L24 -32 M18 -56 L-18 -16 M22 -40 L-12 -4 M8 -66 L-24 -32" stroke="#C9962F" stroke-width="3" fill="none"/>`);
  return {
    sun: [1040, 130, 54],
    body: hills(430, '#A8B9C9') + ground(500, C.green) +
      factory(70, 540, 1.2, '#BFE3C9') +
      pine(350, 540, 1.15) + pine(430, 540, 1.0) +
      bars(520, 540, 150, [0.32, 0.5, 0.82], [C.teal, C.teal, C.red], 230) +
      coins(740, 540, 4, 0.9) +
      skyline('sg', 960, 500, 0.8, '#CBD5E1'),
  };
};
