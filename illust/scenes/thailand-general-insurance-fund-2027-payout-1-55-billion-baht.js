module.exports = (L, a) => {
  const {C, hills, ground, skyline, bank, safe, coins, doc, stamp} = L;
  // 地面 y=520。基金の建物、金庫、弁済の硬貨、承認印の押された請求書類。
  return {
    sun: [1090, 130, 44],
    body: hills(450) + skyline('th', 980, 520, 0.8, '#D6C9B0') + ground(520) +
      bank(200, 520, 1.15) +
      safe(500, 520, 1.1) +
      coins(640, 520, 5, 1.1) +
      doc(760, 440, 1.0, -4, 5, [1, 2]) + stamp(870, 480, 0.9),
  };
};
