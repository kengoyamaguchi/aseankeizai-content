module.exports = (L, a) => {
  const {C, hills, ground, skyline, rack, pylon, wire, bars, flag} = L;
  // 地面 y=500。旗は y=300, s=0.8 → pole=250
  return {
    sun: [1090, 130, 46],
    body: hills(450) + ground(500) + skyline('th', 160, 500, 0.85) +
      pylon(420, 500, 0.9) + wire([420, 310], [560, 330], 20) +
      rack(560, 500, 1.0) + rack(655, 500, 1.0) +
      bars(800, 500, 150, [0.6, 0.8], [C.gray, C.red], 220) +
      flag('th', 1040, 300, 0.8, 250),
  };
};
