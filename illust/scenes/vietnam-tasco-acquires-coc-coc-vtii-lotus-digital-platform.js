module.exports = (L, a) => {
  const {C, ground, hills, skyline, car, charger, phone, rack, flag} = L;
  const scr = `<rect x="-42" y="-84" width="84" height="60" rx="6" fill="#E1E8F0"/><path d="M-30 -40 L-10 -70 L10 -50 L30 -76" fill="none" stroke="${C.teal}" stroke-width="5" stroke-linecap="round"/><circle cx="10" cy="-50" r="6" fill="${C.red}"/>` +
    [0,1].map(i=>`<rect x="-42" y="${-10+i*30}" width="84" height="22" rx="5" fill="#E1E8F0"/><circle cx="-28" cy="${1+i*30}" r="7" fill="${[C.blue,C.gold][i]}"/>`).join('') +
    `<rect x="-42" y="70" width="84" height="16" rx="8" fill="${C.navy}"/>`;
  return {
    sun: [1100, 120, 40],
    body: hills(450) + skyline('vn', 1080, 540, 0.85, '#D3DBE5') + ground(540) +
      charger(150, 540, 0.9) +
      car(360, 540, 1.1, C.navy, true) +
      phone(620, 408, 1.1, scr) +
      rack(800, 540, 0.9) +
      flag('vn', 960, 330, 0.8, 262),
  };
};
