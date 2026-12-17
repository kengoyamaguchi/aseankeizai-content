module.exports = (L, a) => {
  const {C, floor, tower, signal, bank, doc, warn, coins} = L;
  return {
    sun: [1090, 120, 40],
    body: floor(540) + tower(200, 540, 1.3) + signal(200, 200, 40, C.blue) +
      doc(470, 330, 1.0, -4, 5, [1]) +
      warn(620, 540, 1.0) +
      bank(850, 540, 0.95) + coins(1080, 540, 3, 0.8),
  };
};
