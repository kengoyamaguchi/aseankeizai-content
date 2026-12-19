module.exports = (L, a) => {
  const {C, sea, ground, cship, crane, chip, rack, bars, flag, skyline} = L;
  return {
    sun: [1100, 120, 40],
    body: sea(400, [[150, 430, 60], [380, 450, 50]]) + cship(300, 430, 0.7, 1) + ground(470, '#D8C9A6') +
      skyline('my', 1000, 470, 0.5, '#D3DBE5') +
      crane(560, 470, 0.8) + chip(700, 380, 0.9) + rack(820, 560, 0.8) +
      bars(560, 600, 260, [0.4, 0.85], [C.gray, C.red], 90) +
      flag('my', 1080, 280, 0.8, 237),
  };
};
