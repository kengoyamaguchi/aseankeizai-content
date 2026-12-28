module.exports = (L, a) => {
  const {C, skyline, floor, house, doc, coins, flag, g, route} = L;
  const cal = (x, y, c) => g(x, y, 1, `<rect x="-52" y="-50" width="104" height="100" rx="8" fill="#FFFFFF" stroke="${C.navy}" stroke-width="4"/><rect x="-52" y="-50" width="104" height="26" rx="8" fill="${c}"/>` + [0, 1, 2].map(r => [0, 1, 2, 3].map(k => `<rect x="${-40 + k * 22}" y="${-14 + r * 20}" width="14" height="12" rx="2" fill="${r === 2 && k === 3 ? c : '#D3DBE5'}"/>`).join('')).join(''));
  return {
    sun: [1090, 120, 44],
    body: skyline('ph', 1030, 540, 0.95, '#CBD5E1') + floor(540) +
      house(90, 540, 1.1, true) + house(250, 540, 1.1, true) +
      doc(470, 512, 1.0, -4, 5, [1]) + cal(660, 250, C.red) + cal(900, 250, C.teal) +
      route([[718, 235], [780, 190], [840, 235]], C.navy, true) + coins(680, 540, 2, 1.0),
  };
};
