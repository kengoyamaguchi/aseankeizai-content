module.exports = (L, a) => {
  const {C, skyline, floor, person, g, coins, doc, flag} = L;
  const podium = g(330, 540, 1, `<path d="M-90 -130 H90 L70 0 H-70 Z" fill="${C.navy}"/><rect x="-102" y="-146" width="204" height="20" rx="6" fill="#5B6B85"/><path d="M36 -146 C36 -180 20 -186 14 -196" stroke="#5B6B85" stroke-width="6" fill="none"/><circle cx="12" cy="-200" r="9" fill="${C.gold}"/>`);
  const box = g(620, 540, 1, `<rect x="-100" y="-130" width="200" height="130" rx="12" fill="${C.red}"/><path d="M-34 -130 V-156 H34 V-130" fill="none" stroke="#8C2F2A" stroke-width="12"/><rect x="-100" y="-82" width="200" height="10" fill="#8C2F2A"/><rect x="-16" y="-92" width="32" height="30" rx="5" fill="${C.gold}"/>`);
  return { body: skyline('sg', 980, 540, 1, '#C5D0DC') + floor(540) + person(330, 430, 1.5, C.teal) + podium + box + coins(790, 540, 5, 1) + coins(870, 540, 8, 1) + doc(620, 320, 0.75, 5, 5, [1]) + flag('sg', 130, 250, 1, 290) };
};
