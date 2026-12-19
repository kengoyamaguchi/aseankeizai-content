module.exports = (L, a) => {
  const {C, floor, skyline, bell, doc, stamp, coins, board, flag} = L;
  return {
    sun: [1090, 110, 40],
    body: skyline('my', 900, 530, 1, '#C5D0C0') + floor(530) +
      bell(240, 300, 0.85) + doc(430, 480, 0.85, -5, 5, [2]) + stamp(560, 430, 0.8) +
      coins(660, 530, 4, 0.9) + board(730, 150, 270, 190, [0.3, 0.45, 0.4, 0.6, 0.72], C.teal) +
      flag('my', 1080, 345, 0.85, 218),
  };
};
