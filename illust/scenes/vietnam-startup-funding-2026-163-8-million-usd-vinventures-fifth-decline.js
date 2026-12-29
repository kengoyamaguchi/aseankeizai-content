module.exports = (L, a) => {
  const {C, skyline, floor, bars, arrow, sprout, coins, person} = L;
  return { sun: [1090, 120, 42], body: skyline('vn', 1040, 540, 0.8, '#D3DBE5') + floor(540) +
    bars(110, 540, 470, [1, 0.5, 0.35, 0.265, 0.185], [C.navy, C.navy, C.navy, C.navy, C.red], 330) + arrow(640, 260, 0.8, 'down', C.red) +
    sprout(680, 540, 0.8) + sprout(760, 540, 0.8) + coins(870, 540, 9, 1) + person(950, 540, 1, C.teal) };
};
