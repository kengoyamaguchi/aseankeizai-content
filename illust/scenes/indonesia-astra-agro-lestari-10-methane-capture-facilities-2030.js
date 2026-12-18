module.exports = (L, a) => {
  const {C, hills, ground, palm, factory, g, route, sprout, flag} = L;
  const pond = `<ellipse cx="0" cy="0" rx="130" ry="26" fill="#3E6E7A"/><path d="M-120 -4 C-80 -60 80 -60 120 -4 Z" fill="#2B3A55"/>` +
    `<path d="M-90 -18 C-50 -44 50 -44 90 -18" stroke="#FFFFFF" stroke-width="3" fill="none" opacity="0.5"/>`;
  const dome = `<rect x="-60" y="-12" width="120" height="12" fill="#9AA3B5"/><path d="M-54 -12 C-54 -90 54 -90 54 -12 Z" fill="${C.teal}"/>`;
  return {
    sun: [1090, 120, 40],
    body: hills(520) + ground(520, C.green) +
      palm(70, 520, 1.0) + palm(180, 520, 0.8) + factory(270, 520, 1.1, C.gold) +
      g(600, 548, 1, pond) + g(830, 520, 1, dome) +
      route([[660, 470], [740, 400], [800, 440]], C.navy) + sprout(960, 480, 1.0) +
      flag('id', 1080, 300, 0.8, 275),
  };
};
