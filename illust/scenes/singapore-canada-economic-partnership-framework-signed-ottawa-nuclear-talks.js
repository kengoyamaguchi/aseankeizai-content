module.exports = (L, a) => {
  const {C, hills, ground, skyline, plane, merge, doc, stamp, chip, flag} = L;
  // 地面 y=520。旗は y=300, s=0.9 → pole=(520-300)/0.9≈244
  return {
    sun: [1090, 130, 44],
    body: hills(460) + ground(520) +
      skyline('sg', 760, 520, 0.8, '#C9D3DF') +
      merge([160, 200], [160, 420], [470, 310], C.gold) +
      plane(250, 160, 0.8) +
      doc(600, 440, 0.95, -4, 5, [1, 3]) + stamp(680, 470, 0.8) +
      chip(380, 472, 0.55) +
      flag('sg', 1060, 300, 0.9, 244),
  };
};
