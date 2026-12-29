module.exports = (L, a) => {
  const {C, skyline, floor, doc, safe, coins, person, flag, g} = L;
  const cal = g(700, 300, 1, `<rect x="-90" y="-100" width="180" height="180" rx="12" fill="#FFFFFF" stroke="${C.navy}" stroke-width="5"/><rect x="-90" y="-100" width="180" height="44" rx="12" fill="${C.red}"/>` + [0, 1, 2].map(r => [0, 1, 2, 3].map(c => `<rect x="${-70 + c * 38}" y="${-40 + r * 38}" width="26" height="26" rx="4" fill="${r === 2 && c === 1 ? C.gold : '#D5DCE6'}"/>`).join('')).join(''));
  return { body: skyline('th', 1000, 540, 0.95, '#D6C9B0') + floor(540) + safe(210, 530, 1.25) + coins(370, 535, 4, 1) + coins(450, 535, 6, 1) + cal + person(700, 535, 1.05, C.navy) + doc(825, 510, 0.8, 4, 5) + flag('th', 1090, 330, 0.95, 221) };
};
