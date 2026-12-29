module.exports = (L, a) => {
  const {C, g, skyline, floor, shop, person, tag} = L;
  const cart = (x, y, s) => g(x, y, s, `<path d="M-70 -90 L-50 -90 L-30 -30 L50 -30 L66 -78 L-46 -78" fill="none" stroke="${C.navy}" stroke-width="7" stroke-linejoin="round" stroke-linecap="round"/><path d="M-40 -74 L62 -74 L49 -36 L-28 -36 Z" fill="#CFE0EE"/><circle cx="-12" cy="-92" r="17" fill="${C.gold}"/><circle cx="20" cy="-90" r="15" fill="#E07A3C"/><circle cx="44" cy="-88" r="13" fill="${C.gold}"/><path d="M-30 -30 L-24 -16 L46 -16" fill="none" stroke="${C.navy}" stroke-width="6"/><circle cx="-18" cy="-9" r="9" fill="#2A2F36"/><circle cx="40" cy="-9" r="9" fill="#2A2F36"/>`);
  return {
    sun: [1100, 115, 42],
    body: skyline('sg', 960, 540, 0.9, '#C5D0DC') + floor(540) + shop(110, 540, 1.9, C.teal) +
      cart(480, 540, 1.3) + person(620, 540, 1.3, C.navy) + person(710, 540, 1.2, C.gold) + tag(560, 270, 0.9, -8),
  };
};
