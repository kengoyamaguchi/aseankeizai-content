module.exports = (L, a) => {
  const {C, g, sea, factory, crane, cship, route} = L;
  return {
    sun: [1060, 120, 48],
    body: sea(430, [[780, 470, 60], [900, 600, 70], [1060, 500, 60], [760, 600, 50]]) +
      `<path d="M0 470 L720 470 L760 630 L0 630 Z" fill="#C2A77E"/>` +
      factory(60, 470, 1.3, '#F7D36B') +
      g(380, 470, 1, `<path d="M-90 0 L-50 -50 L-10 -84 L30 -50 L80 0 Z" fill="#8F5D33"/><path d="M-50 0 L-10 -84 L30 -50 L80 0 Z" fill="#7A4D2A"/>`) +
      crane(600, 470, 1.1, C.red) + cship(980, 545, 0.85, -1) + route([[900, 470], [760, 340], [660, 330]], C.navy, true),
  };
};
