module.exports = (L, a) => {
  const {C, hills, ground, skyline, barrier, tag, car, flag, clouds} = L;
  return {
    sun: [1080, 120, 42],
    body: clouds([[300, 150, 1], [700, 120, 0.8]]) + hills(440) + ground(500, '#8C96A5') +
      L.g(0, 0, 1, '<path d="M0 560 H1200" stroke="#F7F1E6" stroke-width="5" stroke-dasharray="40 30"/>') +
      skyline('my', 860, 500, 1.0, '#CBD5E1') + barrier(110, 500, 120) + tag(500, 365, 1.2, -8) +
      car(380, 600, 1.0, C.red) + car(670, 600, 1.0, C.gold) + flag('my', 1100, 325, 0.9, 175),
  };
};
