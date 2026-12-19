module.exports = (L, a) => {
  const {C, sea, ground, gasPlant, lng, pylon, wire, flag} = L;
  return {
    sun: [1100, 120, 40],
    body: sea(380, [[700, 400, 60], [900, 420, 50]]) + lng(760, 375, 0.6) + ground(470, '#D8C9A6') +
      gasPlant(80, 530, 1.1) + pylon(640, 560, 0.8) + wire([520, 480], [590, 440], 14) + wire([690, 440], [900, 470], 16) +
      pylon(960, 560, 0.6) + flag('vn', 1090, 300, 0.8, 325),
  };
};
