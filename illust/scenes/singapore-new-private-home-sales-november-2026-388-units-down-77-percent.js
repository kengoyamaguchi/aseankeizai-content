module.exports = (L, a) => {
  const {C, hills, ground, clouds, blocks, skyline, person, bars, arrow, palm} = L;
  return {
    sun: [1060, 120, 46],
    body: hills(450, '#A8B9C9') + ground(540) + clouds([[560, 150, 0.8]]) +
      blocks(100, 540, [[0, 70, 220], [90, 60, 290], [170, 80, 190]], C.gray) +
      person(380, 540, 0.9, C.red) + person(440, 540, 0.95, C.navy) + skyline('sg', 700, 540, 0.8) +
      bars(960, 540, 90, [0.9, 0.25], [C.navy, C.red], 180) + arrow(1000, 310, 0.8, 'down', C.red) + palm(1110, 540, 0.8),
  };
};
