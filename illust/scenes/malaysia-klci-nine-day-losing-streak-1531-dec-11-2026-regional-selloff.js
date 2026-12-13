// KLCIの9営業日続落：ツインタワー、右下がりの折れ線ボード、上場の鐘、下向き矢印
module.exports = (L, a) => {
  const {C, floor, skyline, bell, board, arrow, flag} = L;
  return {
    sun: [1100, 110, 40],
    top: '#F7F1E6', bot: '#EBDCC2',
    body: skyline('my', 960, 530, 1.05, '#CBD5E1') + floor(530) +
      board(250, 150, 420, 270, [0.92, 0.85, 0.8, 0.72, 0.66, 0.58, 0.5, 0.42, 0.34], C.red) +
      bell(160, 540, 0.95) +
      arrow(760, 330, 0.6, 'down', C.red) + flag('my', 1090, 330, 0.8, 250),
  };
};
