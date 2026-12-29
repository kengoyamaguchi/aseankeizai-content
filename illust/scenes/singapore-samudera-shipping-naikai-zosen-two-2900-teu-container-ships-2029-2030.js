module.exports = (L, a) => {
  const {C, skyline, sea, cship, crane, hills} = L;
  return { sun: [1090, 120, 46], body: hills(380, '#B8C6D3') + skyline('sg', 1000, 390, 0.6, '#C5D0DC') + sea(390, [[90, 590, 60], [560, 600, 80], [1080, 600, 60], [620, 440, 50]]) +
    `<path d="M0 430 H330 V480 H0 Z" fill="#C2A77E"/><path d="M0 480 H330 V630 H0 Z" fill="#9E8562"/>` + crane(110, 430, 1.1) + crane(250, 430, 1.1, C.navy) + cship(560, 520, 0.8, 1) + cship(930, 560, 0.95, 1) };
};
