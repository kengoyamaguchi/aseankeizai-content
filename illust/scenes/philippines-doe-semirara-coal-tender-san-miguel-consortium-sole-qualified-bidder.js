module.exports = (L, a) => {
  const {C, hills, ground, sea, gasPlant, train, track, doc, magnifier} = L;
  return {
    sun: [1080, 130, 44],
    body: hills(430) + sea(440, [[150, 470, 60], [420, 480, 70]]) + ground(500) +
      track(500) + train(60, 500, 0.9, 3) +
      gasPlant(680, 500, 0.85) +
      doc(900, 300, 0.85, -6, 5, [1]) +
      magnifier(1010, 360, 0.8),
  };
};
