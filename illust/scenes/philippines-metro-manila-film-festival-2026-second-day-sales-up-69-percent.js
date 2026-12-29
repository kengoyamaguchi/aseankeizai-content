module.exports = (L, a) => {
  const {C, floor, person, coins, bars} = L;
  const seat = (x, y, col) => `<rect x="${x}" y="${y - 62}" width="62" height="62" rx="12" fill="${col}"/><rect x="${x - 7}" y="${y - 28}" width="76" height="28" rx="8" fill="${C.navy}"/>`;
  const curtain = `<rect x="0" y="0" width="1200" height="540" fill="#F1E4CB"/><rect x="400" y="110" width="620" height="280" rx="6" fill="#FFFFFF" stroke="${C.navy}" stroke-width="8"/>` +
    `<path d="M1040 90 H1200 V540 H1090 C1110 380 1070 220 1040 90 Z" fill="${C.red}"/><path d="M1100 90 C1130 240 1150 400 1140 540" fill="none" stroke="#8E2A2A" stroke-width="5"/>`;
  return {
    body: curtain + floor(540) + bars(600, 350, 230, [0.42, 0.9], [C.gold, C.red], 200) +
      person(130, 540, 1.2, C.teal) + person(215, 540, 1.2, C.navy) + person(300, 540, 1.2, C.gold) +
      [420, 520, 620, 720, 820, 920].map((x, i) => seat(x, 540, C.red)).join('') + coins(1040, 590, 3, 0.8),
  };
};
