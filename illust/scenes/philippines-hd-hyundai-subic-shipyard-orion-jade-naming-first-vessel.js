module.exports = (L, a) => {
  const {C, hills, ground, sea, crane, person, clouds, g} = L;
  // タンカー（手描き）：船体、甲板の配管、船尾の居住区
  const tanker = g(470, 480, 1.1,
    '<polygon points="0,-40 420,-40 400,0 20,0" fill="#4B5A70"/>' +
    '<rect x="0" y="-44" width="420" height="6" fill="#B23A3A"/>' +
    '<rect x="60" y="-52" width="250" height="5" fill="#8D97A8"/>' +
    '<rect x="90" y="-60" width="8" height="10" fill="#8D97A8"/><rect x="170" y="-60" width="8" height="10" fill="#8D97A8"/><rect x="250" y="-60" width="8" height="10" fill="#8D97A8"/>' +
    '<rect x="340" y="-100" width="60" height="58" fill="#F4F1EA"/><rect x="350" y="-90" width="40" height="8" fill="#9FB3C8"/>' +
    '<rect x="372" y="-122" width="12" height="22" fill="#B23A3A"/>');
  return {
    sun: [1060, 130, 44],
    body: hills(380) + sea(380, [[150, 430, 60], [600, 500, 80], [1000, 450, 50]]) +
      ground(520) + tanker +
      crane(120, 600, 1.0, C.gold) + crane(1000, 600, 0.95, C.red) +
      person(320, 600, 0.8, C.navy, C.gold) + person(380, 600, 0.8, C.teal, C.gold) +
      clouds([[300, 150, 1], [700, 120, 0.8]]),
  };
};
