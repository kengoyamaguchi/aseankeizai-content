module.exports = (L, a) => {
  const {C, skyline, floor, bank, phone, warn, magnifier, person, flag} = L;
  const scr = `<rect x="-42" y="-84" width="84" height="44" rx="8" fill="#C9D1DC"/><rect x="-42" y="-26" width="84" height="18" rx="5" fill="#E1E8F0"/><rect x="-42" y="0" width="84" height="18" rx="5" fill="#E1E8F0"/><path d="M-22 40 L22 80 M22 40 L-22 80" stroke="${C.red}" stroke-width="10" stroke-linecap="round"/>`;
  return { body: skyline('sg', 1000, 540, 0.95, '#C5D0DC') + floor(540) + bank(230, 540, 1.1) + person(440, 540, 1.15, C.teal) + phone(570, 390, 1.22, scr) + warn(720, 290, 0.9) + magnifier(770, 450, 0.85) + flag('sg', 60, 330, 0.0001 + 0.6, 350) };
};
