module.exports = (L, a) => {
  const {C, hills, ground, clouds, skyline, bank, bell, bars, arrow, flag} = L;
  return {
    sun: [1090, 120, 46],
    body: hills(480) + clouds([[700, 120, 1]]) + ground(540) +
      bank(170, 540, 1.0) +
      bell(480, 512, 1.0) +
      bars(640, 540, 260, [0.35, 0.5, 0.65, 0.85], [C.navy, C.navy, C.navy, C.gold], 230) +
      arrow(960, 470, 0.8, 'up', C.gold) +
      flag('sg', 1070, 330, 0.7, (540 - 330) / 0.7),
  };
};
