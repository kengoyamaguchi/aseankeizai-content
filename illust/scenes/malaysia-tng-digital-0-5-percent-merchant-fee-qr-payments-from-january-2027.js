module.exports = (L, a) => {
  const {C, hills, ground, skyline, shop, person, phone, tag, coins} = L;
  const qr = `<g fill="${C.navy}"><rect x="-38" y="-82" width="28" height="28"/><rect x="10" y="-82" width="28" height="28"/><rect x="-38" y="-30" width="28" height="28"/><rect x="10" y="-30" width="12" height="12"/><rect x="26" y="-14" width="12" height="12"/><rect x="-6" y="-14" width="12" height="12"/><rect x="-6" y="14" width="12" height="12"/><rect x="14" y="14" width="24" height="12"/><rect x="-38" y="22" width="12" height="12"/><rect x="-6" y="42" width="44" height="12"/></g><g fill="#F3F6FA"><rect x="-32" y="-76" width="16" height="16"/><rect x="16" y="-76" width="16" height="16"/><rect x="-32" y="-24" width="16" height="16"/></g>`;
  return {
    sun: [1090, 130, 44],
    body: hills(450) + skyline('my', 1050, 530, 0.7, '#D6C9B0') + ground(530) +
      shop(110, 530, 1.2, C.gold) + person(330, 530, 1, C.navy) + phone(520, 410, 1, qr) +
      tag(770, 330, 0.8, -8) + coins(930, 530, 5, 1),
  };
};
