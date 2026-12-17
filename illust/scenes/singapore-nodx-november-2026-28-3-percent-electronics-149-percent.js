module.exports = (L, a) => {
  const {C, ground, skyline, crane, parcel, chip, flag, clouds} = L;
  // 地面 y=540。旗は y=330, s=0.8, pole=262.5 → 540
  return {
    sun: [1090, 120, 44],
    body: skyline('sg', 640, 540, 0.9, '#CBD5E1') + clouds([[560, 140, 0.9]]) + ground(540) +
      crane(150, 540, 1.0, C.red) +
      parcel(420, 540, 1.1, C.gold) + parcel(500, 540, 0.9, C.teal) +
      chip(720, 466, 0.9) +
      flag('sg', 1040, 330, 0.8, 262.5),
  };
};
