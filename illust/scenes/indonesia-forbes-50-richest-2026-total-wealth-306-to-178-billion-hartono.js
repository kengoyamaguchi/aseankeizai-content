module.exports = (L, a) => {
  const {C, ground, skyline, bank, bars, arrow, coins, person} = L;
  return {
    sun: [1090, 130, 46],
    body: ground(500) + skyline('id', 110, 500, 1.0, '#C5D0C0') + bank(520, 500, 1.1) +
      bars(660, 500, 190, [0.9, 0.5], [C.navy, C.red], 220) + arrow(960, 240, 0.8, 'down', C.red) +
      coins(1070, 530, 3, 0.9) + person(940, 505, 1.0, C.teal),
  };
};
