module.exports = (L, a) => {
  const {C, hills, ground, flag, sprout, doc, person, g} = L;
  const tree = (x, y, s, c) => g(x, y, s, `<rect x="-8" y="-50" width="16" height="50" fill="#8A6238"/><circle cx="0" cy="-90" r="46" fill="${c}"/><circle cx="-30" cy="-66" r="32" fill="${c}"/><circle cx="30" cy="-66" r="32" fill="${c}"/>`);
  const sat = g(700, 150, 1, `<rect x="-26" y="-30" width="52" height="60" rx="6" fill="${C.navy}"/><rect x="-120" y="-20" width="80" height="40" fill="${C.blue}"/><rect x="40" y="-20" width="80" height="40" fill="${C.blue}"/><path d="M-40 0 H-26 M26 0 H40" stroke="#5B6B85" stroke-width="6"/><path d="M-18 40 a18 12 0 0 0 36 0 Z" fill="${C.gold}"/>`) + `<path d="M690 200 L440 440 H900 L710 200 Z" fill="${C.gold}" opacity="0.2"/>`;
  return { sun: [1080, 110, 42], body: hills(440, '#9DB39A') + ground(440, C.green) + sat + [100, 220, 340, 460, 580, 700].map((x, i) => tree(x, 480 + (i % 2) * 12, 0.95, i % 2 ? '#5F8F57' : '#6FA35B')).join('') + ground(545, '#8DAE74') + person(150, 580, 0.9, C.navy) + sprout(270, 545, 0.9) + sprout(380, 545, 0.9) + doc(880, 500, 0.95, 4, 5, [1]) + flag('ph', 1070, 330, 0.95, 226) };
};
