module.exports = (L, a) => {
  const {C, skyline, floor, car, person, charger, flag, g} = L;
  const stage = (x, w) => g(x, 545, 1, `<ellipse cx="0" cy="8" rx="${w}" ry="22" fill="#D9C9A5"/><ellipse cx="0" cy="0" rx="${w}" ry="22" fill="#F4ECD8" stroke="${C.gold}" stroke-width="4"/>`);
  const light = x => g(x, 0, 1, `<path d="M-14 118 L-110 520 H110 L14 118 Z" fill="#FFF3C4" opacity="0.5"/><rect x="-22" y="98" width="44" height="24" rx="5" fill="${C.navy}"/>`);
  return { body: skyline('sg', 930, 460, 0.8, '#CBD5E1') + floor(460) + light(250) + light(580) + light(900) + stage(250, 160) + stage(580, 160) + stage(900, 160) + car(240, 545, 1, C.red, true) + car(570, 545, 1, C.teal, true) + car(890, 545, 1, C.navy, true) + person(415, 590, 0.95, C.gold) + person(745, 590, 0.95, C.navy) + flag('sg', 1100, 300, 0.9, 178) };
};
