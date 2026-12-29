module.exports = (L, a) => {
  const {C, ground, palm, person, coins, flag, g} = L;
  let win = ''; for (let r = 0; r < 5; r++) for (let c = 0; c < 6; c++) win += `<rect x="${22 + c * 50}" y="${-316 + r * 50}" width="32" height="32" rx="3" fill="${(r * 5 + c * 3) % 4 ? C.gold : '#8C9BB3'}"/>`;
  const hotel = g(150, 540, 1, `<rect x="0" y="-336" width="325" height="336" fill="#EFE6D3" stroke="${C.navy}" stroke-width="5"/>` + win + `<rect x="130" y="-56" width="66" height="56" fill="${C.red}"/>`);
  const deal = g(700, 300, 1, `<g transform="rotate(-9)"><path d="M-95 -110 H-6 L8 -60 L-10 -15 L10 35 L-4 95 H-95 Z" fill="#FFFFFF" stroke="${C.navy}" stroke-width="4"/><path d="M-76 -76 H-22 M-76 -46 H-14 M-76 -16 H-28 M-76 14 H-16 M-76 44 H-22" stroke="#A9B4C6" stroke-width="7"/></g><g transform="translate(34,6) rotate(10)"><path d="M-6 -110 H95 V95 H-4 L10 35 L-10 -15 L8 -60 Z" fill="#FFFFFF" stroke="${C.navy}" stroke-width="4"/><path d="M24 -76 H76 M24 -46 H76 M24 -16 H76 M24 14 H76" stroke="#A9B4C6" stroke-width="7"/><circle cx="54" cy="58" r="20" fill="none" stroke="${C.red}" stroke-width="6"/></g>`);
  return { sun: [1080, 110, 46], body: ground(450, C.green) + ground(540, '#B9A47A') + hotel + palm(540, 545, 1) + deal + person(660, 555, 1.1, C.navy) + person(800, 555, 1.1, C.teal) + coins(910, 550, 3, 1) + palm(1000, 545, 0.95) + flag('my', 1105, 325, 0.9, 239) };
};
