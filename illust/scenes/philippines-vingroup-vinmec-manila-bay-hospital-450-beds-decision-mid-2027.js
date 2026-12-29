module.exports = (L, a) => {
  const {C, sea, skyline, palm, person, house, flag, g} = L;
  let win = ''; for (let r = 0; r < 4; r++) for (let c = 0; c < 7; c++) if (!(c === 3 && r < 2)) win += `<rect x="${22 + c * 46}" y="${-236 + r * 48}" width="30" height="30" rx="3" fill="#8FB3D1"/>`;
  const hosp = g(420, 470, 1, `<rect x="0" y="-256" width="345" height="256" fill="#FFFFFF" stroke="${C.navy}" stroke-width="5"/>` + win + `<rect x="150" y="-230" width="46" height="62" fill="${C.red}" opacity="0"/><path d="M164 -236 h18 v22 h22 v18 h-22 v22 h-18 v-22 h-22 v-18 h22 Z" fill="${C.dgreen}"/><rect x="144" y="-44" width="58" height="44" fill="${C.navy}"/>`);
  return { sun: [190, 200, 50], body: skyline('ph', 990, 400, 0.7, '#CBD5E1') + `<rect x="0" y="400" width="1200" height="110" fill="#A9BF8A"/>` + sea(510, [[120, 560, 80], [420, 600, 90], [760, 560, 80], [1020, 600, 80]]) + palm(110, 480, 0.95) + house(250, 475, 0.95) + hosp + person(830, 480, 0.95, '#FFFFFF') + person(890, 480, 0.95, C.teal) + palm(985, 480, 0.9) };
};
