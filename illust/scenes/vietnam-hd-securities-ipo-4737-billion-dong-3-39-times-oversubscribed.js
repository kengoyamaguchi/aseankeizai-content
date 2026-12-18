module.exports = (L, a) => {
  const {C, floor, skyline, bank, bell, phone, coins, person, flag} = L;
  const screen = `<rect x="-42" y="-84" width="84" height="50" rx="8" fill="${C.blue}"/>` +
    [0, 1, 2].map(i => `<rect x="-42" y="${-20 + i * 30}" width="84" height="22" rx="5" fill="#E1E8F0"/><circle cx="-28" cy="${-9 + i * 30}" r="7" fill="${[C.teal, C.gold, C.red][i]}"/>`).join('') +
    `<rect x="-42" y="70" width="84" height="16" rx="8" fill="${C.navy}"/>`;
  return {
    body: skyline('vn', 930, 520, 0.55, '#CBD5E1') + floor(520) +
      bank(230, 520, 1.0) + bell(500, 250, 0.75) + phone(700, 370, 0.95, screen) +
      person(530, 520, 0.9, C.navy) + person(590, 520, 0.9, C.gold) + coins(820, 520, 5, 0.9) +
      flag('vn', 1060, 300, 0.8, 275),
  };
};
