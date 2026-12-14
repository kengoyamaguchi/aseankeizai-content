module.exports = (L, a) => {
  const {C, hills, ground, skyline, crane, parcel, person, doc, magnifier} = L;
  // 地面 y=520。税関の検査：港のクレーン、押収された荷物、検査員、書類、虫めがね。
  return {
    sun: [1090, 130, 44],
    body: hills(450) + skyline('my', 1020, 520, 0.8, '#D6C9B0') + ground(520) +
      crane(160, 520, 1.2, C.navy) +
      parcel(340, 484, 1.3, C.gold) + parcel(450, 484, 1.3) +
      person(590, 520, 1, C.red) + doc(740, 490, 1, -4, 5, [1, 3]) +
      magnifier(520, 300, 1.05),
  };
};
