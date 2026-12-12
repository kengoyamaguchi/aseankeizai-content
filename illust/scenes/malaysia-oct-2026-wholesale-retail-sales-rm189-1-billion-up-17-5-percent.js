module.exports = (L, a) => {
  const {C, ground, hills, clouds, skyline, shop, stall, bars, pump, parcel} = L;
  return {
    sun: [1090, 130, 46],
    body: hills(470) + clouds([[640, 140, 1]]) + ground(540) +
      shop(60, 540, 1.1, C.blue) + stall(300, 540, 0.85, C.red) +
      bars(460, 540, 240, [0.9, 0.28], [C.navy, C.gold], 250) +
      pump(800, 540, 0.9) +
      skyline('my', 1060, 540, 0.8, '#CBD5CB'),
  };
};
