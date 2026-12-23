module.exports = (L, a) => {
  const {C, g, skyline, ground, car, crane, doc, flag} = L;
  const viaduct = g(0, 0, 1, `<rect x="300" y="400" width="620" height="18" fill="#8C96A8"/><rect x="300" y="392" width="620" height="8" fill="#6F7A8F"/>` + [340,480,620,760,880].map(x=>`<rect x="${x}" y="418" width="22" height="102" fill="#A3ADC4"/>`).join(''));
  return {
    sun: [1080, 130, 50],
    body: skyline('vn', 160, 520, 0.9, '#CBD5E1') + ground(520, '#B9C79A') + viaduct +
      car(420, 388, 0.7, C.blue) + car(700, 388, 0.7, C.red) + car(560, 560, 0.8, C.teal) +
      crane(1000, 520, 0.8) + doc(170, 600, 0.6, -6, 4, [1]) + flag('vn', 1080, 300, 0.8, 275),
  };
};
