module.exports = (L, a) => {
  const {C, floor, skyline, person, doc, coins, board, flag} = L;
  return {
    body: skyline('my', 880, 530, 1, '#C5D0C0') + floor(530) +
      person(150, 530, 1, C.navy) + doc(310, 470, 0.9, -6, 5, [1]) + coins(460, 530, 4, 0.9) +
      board(560, 140, 400, 230, [0.9, 0.85, 0.72, 0.55], '#3E9C6A') + flag('my', 1080, 345, 0.85, 218),
  };
};
