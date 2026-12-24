module.exports = (L, a) => {
  const {C, hills, ground, sea, lng, gasPlant, bess, doc, flag} = L;
  return {
    sun: [1070, 130, 44],
    body: hills(430) + sea(430, [[120, 470, 60], [420, 480, 70]]) + lng(120, 480, 0.9) +
      ground(500) +
      L.g(0, 0, 1, '<rect x="560" y="400" width="120" height="100" rx="8" fill="#94A3B8"/><rect x="700" y="420" width="100" height="80" rx="8" fill="#CBD5E1"/>') +
      gasPlant(830, 500, 0.8) +
      bess(470, 500, 0.8) +
      doc(330, 290, 0.9, -6, 5, [0]) +
      flag('vn', 1100, 320, 0.75, 240),
  };
};
