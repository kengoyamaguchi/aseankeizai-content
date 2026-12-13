module.exports = (L, a) => {
  const {C, hills, ground, factory, flag, doc, stamp, pump, train, track, gasPlant} = L;
  return {
    sun: [1060, 120, 46],
    body: hills(440) + ground(470, C.green) +
      factory(80, 470, 1.2, '#E9B44C') +
      pump(560, 470, 0.9) +
      track(540) + train(60, 540, 0.62, 3) +
      flag('id', 760, 250, 0.9, 220) + flag('us', 860, 250, 0.9, 220) +
      doc(1040, 400, 0.8, -5, 5, [1]) + stamp(1040, 280, 0.8),
  };
};
