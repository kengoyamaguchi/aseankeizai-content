module.exports = (L, a) => {
  const {C, skyline, floor, person, brain, chip, coins, g, stamp, plane} = L;
  const pass = g(560, 330, 1, `<path d="M-30 -190 L0 -120 L30 -190" fill="none" stroke="${C.red}" stroke-width="12"/><rect x="-125" y="-120" width="250" height="300" rx="16" fill="#FFFFFF" stroke="${C.navy}" stroke-width="6"/><rect x="-125" y="-120" width="250" height="56" rx="14" fill="${C.navy}"/><circle cx="0" cy="-4" r="26" fill="#E6B98F"/><path d="M-46 72 V54 a30 30 0 0 1 30 -30 H16 a30 30 0 0 1 30 30 V72 Z" fill="${C.teal}"/><rect x="-80" y="96" width="160" height="12" rx="6" fill="#B9C2CF"/><rect x="-80" y="122" width="116" height="12" rx="6" fill="#B9C2CF"/>`);
  return { body: skyline('sg', 1000, 540, 1, '#C5D0DC') + floor(540) + brain(230, 270, 1) + person(170, 540, 1.2, C.navy) + person(290, 540, 1.2, C.gold) + pass + stamp(650, 480, 0.9) + coins(770, 540, 7, 1) + plane(880, 160, 0.9) };
};
