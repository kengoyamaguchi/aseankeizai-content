module.exports = (L, a) => {
  const {C, hills, ground, factory, car, bess, g, flag} = L;
  const arm = `<rect x="-50" y="-24" width="100" height="24" rx="4" fill="${C.navy}"/>` +
    `<g stroke="${C.gold}" stroke-width="22" stroke-linecap="round" fill="none"><path d="M0 -30 L-30 -130 L60 -190"/></g>` +
    `<circle cx="0" cy="-30" r="18" fill="${C.navy}"/><circle cx="-30" cy="-130" r="16" fill="${C.navy}"/>` +
    `<path d="M60 -190 L90 -176 M60 -190 L78 -214" stroke="${C.navy}" stroke-width="8" stroke-linecap="round"/>`;
  return {
    sun: [1060, 130, 44],
    body: hills(520) + ground(520) +
      factory(50, 520, 1.3, C.gold) + g(400, 520, 1, arm) +
      car(640, 520, 1.0, C.teal, true) + bess(800, 520, 0.8) +
      flag('th', 1080, 300, 0.8, 275),
  };
};
