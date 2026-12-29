module.exports = (L, a) => {
  const {C, skyline, floor, bell, coins, arrow, flag, g} = L;
  let s = ''; for (let i = 0; i < 26; i++) s += `<rect x="${430 + (i % 9) * 52}" y="${190 + Math.floor(i / 9) * 62}" width="40" height="48" rx="5" fill="${i < 9 ? C.navy : '#D5DCE6'}"/>` + (i < 9 ? `<rect x="${438 + (i % 9) * 52}" y="${200}" width="24" height="6" fill="${C.gold}"/>` : '');
  return { body: skyline('id', 1010, 540, 0.95, '#CBD5E1') + floor(540) + bell(230, 330, 1.05) + s + coins(480, 535, 9, 1.1) + arrow(640, 480, 0.8, 'right', C.red) + coins(790, 535, 2, 1.1) + flag('id', 1095, 330, 0.95, 221) };
};
