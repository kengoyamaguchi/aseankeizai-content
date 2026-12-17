module.exports = (L, a) => {
  const {C, floor, skyline, bank, phone, warn, person, coins} = L;
  const screen = `<rect x="-42" y="-84" width="84" height="50" rx="8" fill="#C9D3DF"/>` +
    [0,1,2].map(i => `<rect x="-42" y="${-20+i*30}" width="84" height="22" rx="5" fill="#E1E8F0"/><circle cx="-28" cy="${-9+i*30}" r="7" fill="#B9C2CF"/>`).join('') +
    `<rect x="-42" y="70" width="84" height="16" rx="8" fill="#B9C2CF"/>`;
  return {
    body: skyline('ph', 1060, 540, 0.85, '#D3DBE5') + floor(540) +
      phone(250, 408, 1.1, screen) +
      warn(250, 230, 0.7) +
      bank(560, 540, 0.95) +
      person(780, 540, 1, C.navy) + person(850, 540, 1, C.teal) + person(920, 540, 1, C.gold) +
      coins(400, 540, 3, 0.8),
  };
};
