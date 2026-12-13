module.exports = (L, a) => {
  const {C, hills, ground, factory, rack, chip, bars, flag, clouds, pylon} = L;
  return {
    sun: [1060, 120, 46],
    body: hills(400) + ground(500) + clouds([[640, 140, 1]]) +
      factory(70, 500, 1.2, C.gold) + rack(470, 500, 1.1) + rack(570, 500, 1.1) +
      pylon(760, 500, 0.8) +
      bars(880, 500, 180, [0.4, 0.62, 0.9], [C.blue, C.teal, C.navy], 190) +
      flag('th', 1100, 270, 0.9, 256),
  };
};
