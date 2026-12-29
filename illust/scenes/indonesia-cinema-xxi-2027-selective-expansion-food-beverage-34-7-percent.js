module.exports = (L, a) => {
  const {C, g, skyline, floor, person, magnifier} = L;
  const cinema = `<rect x="120" y="250" width="380" height="290" fill="#F3E7D0"/><rect x="100" y="230" width="420" height="50" rx="6" fill="${C.navy}"/>` +
    [0,1,2,3,4,5,6,7].map(i => `<circle cx="${130 + i * 51}" cy="255" r="8" fill="${C.gold}"/>`).join('') +
    `<rect x="150" y="310" width="90" height="120" fill="${C.teal}"/><rect x="265" y="310" width="90" height="120" fill="${C.red}"/><rect x="380" y="310" width="90" height="120" fill="${C.gold}"/><rect x="250" y="455" width="120" height="85" fill="${C.deep}"/>`;
  const popcorn = g(690, 540, 1, `<g fill="#F7E3A8" stroke="#D9B75C" stroke-width="3"><circle cx="-48" cy="-160" r="24"/><circle cx="-14" cy="-178" r="26"/><circle cx="24" cy="-174" r="26"/><circle cx="52" cy="-156" r="22"/><circle cx="4" cy="-154" r="24"/></g><path d="M-76 -150 L76 -150 L56 0 L-56 0 Z" fill="#FFFFFF"/><path d="M-76 -150 L-46 -150 L-34 0 L-56 0 Z M-16 -150 L16 -150 L12 0 L-12 0 Z M46 -150 L76 -150 L56 0 L34 0 Z" fill="${C.red}"/>`);
  const cup = g(830, 540, 1, `<path d="M-38 -110 L38 -110 L28 0 L-28 0 Z" fill="${C.teal}"/><rect x="-44" y="-122" width="88" height="14" rx="5" fill="#E1E8F0"/><path d="M6 -122 L18 -180 L36 -186" fill="none" stroke="${C.red}" stroke-width="7" stroke-linecap="round"/>`);
  return {
    sun: [1110, 110, 42],
    body: skyline('id', 1010, 540, 0.95, '#C5D0DC') + floor(540) + cinema + person(570, 540, 1.1, C.navy) + popcorn + cup + magnifier(690, 220, 0.9),
  };
};
