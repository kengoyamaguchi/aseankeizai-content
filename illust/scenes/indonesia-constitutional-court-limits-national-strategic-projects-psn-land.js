module.exports = (L, a) => { const { C } = L;
const land = `<path d="M560 600 L620 500 L900 500 L960 600 Z" fill="#C9A86E" stroke="${C.red}" stroke-width="5" stroke-dasharray="14 10"/>`;
return { sun: [620, 130, 46], body: L.hills(480, '#B8C6D3') + L.skyline('id', 1010, 480, 0.8, '#D5DDE8') + L.ground(480, '#B9C79A') + L.bank(210, 540, 1.1) + L.gavel(440, 420, 1.1) + land + L.crane(740, 500, 0.8) + L.person(1000, 560, 0.9, C.navy) + L.flag('id', 1090, 320, 1, 160) }; };
