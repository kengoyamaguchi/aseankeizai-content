// PVEPとARCTIC JSCの協力協定：ガス処理施設、署名する書類と承認印、ベトナム国旗、点線で結ぶ提携
module.exports = (L, a) => {
  const {C, hills, ground, gasPlant, pump, doc, stamp, flag, route} = L;
  return {
    sun: [1090, 120, 46],
    body: hills(420) + ground(520) +
      gasPlant(150, 520, 1.3) + pump(430, 520, 0.8) +
      doc(690, 492, 0.9, 0, 5, [1, 3]) + stamp(835, 486, 1) +
      route([[300, 200], [520, 120], [760, 220]], C.gold) +
      flag('vn', 1000, 300, 1, 220),
  };
};
