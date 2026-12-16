module.exports = (L, a) => {
  const {C, g, hills, ground, skyline, track, plane, person, flag} = L;
  const car = (dx, nose) => `<path d="M${dx} -14 L${dx} -78 Q${dx} -86 ${dx + 8} -86 L${dx + 150 - (nose ? 30 : 0)} -86 ${nose ? `Q${dx + 172} -82 ${dx + 176} -40` : `L${dx + 158} -86 L${dx + 158} -40`} L${dx + 176 - (nose ? 0 : 18)} -14 Z" fill="#F4F1EA" stroke="${C.navy}" stroke-width="3"/>` +
    `<rect x="${dx}" y="-40" width="${nose ? 176 : 158}" height="10" fill="${C.blue}"/>` +
    [0, 1, 2, 3].map(i => `<rect x="${dx + 14 + i * 34}" y="-74" width="24" height="22" rx="3" fill="#9FB6CC"/>`).join('') +
    `<circle cx="${dx + 30}" cy="-8" r="8" fill="${C.navy}"/><circle cx="${dx + 128}" cy="-8" r="8" fill="${C.navy}"/>`;
  return {
    sun: [700, 120, 40],
    body: hills(440) + ground(520) +
      skyline('th', 140, 520, 0.7) +
      track(520) +
      g(340, 520, 1, car(0, false) + car(166, false) + car(332, true)) +
      plane(980, 170, 1) +
      person(920, 520, 1, C.navy) +
      flag('th', 1080, 310, 0.7, 300),
  };
};
