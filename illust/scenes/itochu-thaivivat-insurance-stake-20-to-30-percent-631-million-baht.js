module.exports = (L, a) => {
  const {C, skyline, floor, pie, arrow, car, g, coins, flag} = L;
  const umbrella = g(930, 540, 1, `<path d="M-190 -190 C-180 -330 180 -330 190 -190 C150 -215 110 -215 65 -190 C25 -215 -25 -215 -65 -190 C-110 -215 -150 -215 -190 -190 Z" fill="${C.red}"/><path d="M0 -295 V-20 a18 18 0 0 0 36 0" fill="none" stroke="${C.navy}" stroke-width="9" stroke-linecap="round"/>`);
  return { body: skyline('th', 560, 540, 0.75, '#DCD0BA') + floor(540) + pie(170, 265, 90, 0.2, C.gold) + arrow(320, 265, 0.7, 'right', C.navy) + pie(480, 265, 110, 0.3, C.gold) + coins(300, 540, 4, 1) + coins(390, 540, 6, 1) + umbrella + car(830, 540, 0.95, C.teal) + flag('th', 1128, 340, 0.6, 333) };
};
