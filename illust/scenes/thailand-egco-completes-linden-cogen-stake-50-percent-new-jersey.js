module.exports = (L, a) => {
  const {C, ground, hills, gasPlant, pylon, pie, blocks, clouds, bolt} = L;
  return {
    sun: [1060, 120, 40],
    top: '#E9EEF5', bot: '#EFE6D6',
    body: clouds([[860, 200, 1]]) + hills(440) + ground(540, '#D8D3C4') +
      gasPlant(120, 540, 1.15) + pylon(560, 540, 0.85) + bolt(470, 470, 1.0, true) +
      blocks(760, 540, [[0, 70, 170], [80, 60, 120], [150, 80, 210], [240, 60, 140]], C.navy) +
      pie(640, 230, 70, 0.5, C.red),
  };
};
