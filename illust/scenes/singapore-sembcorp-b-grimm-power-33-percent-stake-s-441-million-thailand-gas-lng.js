module.exports = (L, a) => {
  const {C, hills, ground, sea, lng, gasPlant, factory, pylon, wire, pie, clouds} = L;
  return {
    sun: [1080, 130, 44],
    top: '#EFE9DD', bot: '#E2D6C1',
    body: hills(380) + sea(400, [[300, 430, 60], [560, 440, 50]]) + ground(470) +
      clouds([[620, 140, 0.9]]) +
      lng(780, 455, 0.9) +
      gasPlant(90, 570, 1.0) +
      pylon(380, 570, 0.8) + pylon(500, 570, 0.8) +
      factory(640, 570, 0.9, C.gold) +
      pie(1020, 560, 50, 0.33, C.red),
  };
};
