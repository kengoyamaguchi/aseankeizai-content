module.exports = (L, a) => {
  const {C, floor, person, doc, stamp, pylon, wire, skyline, flag} = L;
  // 床 y=540。旗は y=300, s=1, pole=240 → 540
  return {
    body: floor(540) +
      flag('vn', 120, 300, 1, 240) +
      person(220, 540, 1.1, C.navy) + person(290, 540, 1.1, C.teal) + person(360, 540, 1.1, C.gold) + person(430, 540, 1.1, C.blue) +
      doc(620, 510, 0.95, -3, 6, [1, 3]) + stamp(630, 370, 0.7) +
      pylon(790, 540, 0.9) +
      skyline('vn', 1010, 540, 0.75, '#D3DBE5'),
  };
};
