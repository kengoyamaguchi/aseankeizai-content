module.exports = (L, a) => {
  const {C, skyline, ground, hills, person, coins, g} = L;
  const stage = g(480, 540, 1, `<path d="M-170 -40 V-190 Q0 -330 170 -190 V-40 Z" fill="${C.navy}"/><path d="M-130 -40 V-170 Q0 -270 130 -170 V-40 Z" fill="#33476B"/><path d="M0 -240 L-110 -40 H-50 Z" fill="${C.gold}" opacity="0.75"/><path d="M0 -240 L110 -40 H50 Z" fill="${C.gold}" opacity="0.75"/><circle cx="0" cy="-240" r="15" fill="${C.red}"/><rect x="-200" y="-40" width="400" height="40" rx="4" fill="#5B6B85"/>`);
  return {
    sun: [1090, 120, 44],
    body: hills(440, '#D9CDB0') + skyline('th', 1000, 520, 0.95, '#DCCDB4') + ground(520) + stage +
      person(110, 550, 1.1, C.red) + person(190, 550, 1.1, C.teal) + person(730, 550, 1.1, C.navy) + person(810, 550, 1.1, C.gold) + coins(910, 550, 5, 1.1),
  };
};
