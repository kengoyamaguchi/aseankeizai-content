module.exports = (L, a) => {
  const {C, skyline, floor, factory, bars, arrow, parcel, g} = L;
  const barrel = (x) => g(x, 540, 1, `<rect x="-34" y="-96" width="68" height="96" rx="8" fill="${C.navy}"/><rect x="-38" y="-72" width="76" height="7" fill="#5B6B85"/><rect x="-38" y="-34" width="76" height="7" fill="#5B6B85"/><ellipse cx="0" cy="-96" rx="34" ry="9" fill="#5B6B85"/>`);
  return {
    sun: [1090, 120, 44],
    body: skyline('my', 1060, 540, 0.95, '#C5D0C0') + floor(540) +
      barrel(110) + barrel(190) + arrow(150, 330, 0.7, 'down', C.teal) +
      factory(290, 540, 1.3, '#E9B44C') +
      bars(600, 540, 330, [0.35, 0.5, 0.68, 0.9, 0.84], [C.navy, C.navy, C.navy, C.navy, C.red], 290),
  };
};
