module.exports = (L, a) => {
  const {C, floor, skyline, phone, env, coins, person, route, flag} = L;
  const screen = `<rect x="-44" y="-90" width="88" height="56" rx="8" fill="${C.teal}"/><rect x="-34" y="-62" width="30" height="8" rx="3" fill="#FFFFFF" opacity="0.8"/>` +
    `<path d="M-40 -96 L40 -28" stroke="${C.red}" stroke-width="8" stroke-linecap="round"/>` +
    [0, 1, 2].map(i => `<rect x="-44" y="${-14 + i * 30}" width="88" height="22" rx="5" fill="#E1E8F0"/>`).join('');
  return {
    body: skyline('sg', 900, 530, 1, '#CBD5E1') + floor(530) +
      phone(260, 386, 1.2, screen) + env(520, 320, 0.7) + route([[600, 340], [660, 400], [680, 440]], C.navy) +
      coins(700, 530, 4, 0.9) + person(830, 530, 1, C.teal) + flag('sg', 1060, 340, 0.85, 224),
  };
};
