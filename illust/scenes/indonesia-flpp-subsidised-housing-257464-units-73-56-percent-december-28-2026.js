module.exports = (L, a) => {
  const {C, skyline, hills, ground, house, doc, coins, flag, g} = L;
  const ghost = (x, y) => g(x, y, 0.8, `<path d="M-60 -60 L0 -110 L60 -60 M-46 -66 V0 H46 V-66" fill="none" stroke="#7F8A78" stroke-width="6" stroke-dasharray="12 8"/>`);
  return { sun: [1090, 110, 42], body: skyline('id', 1010, 420, 0.7, '#C5CFC4') + hills(420, '#B8C6D3') + ground(420, C.green) + ground(560, '#B9B2A5') + [110, 240, 370, 500].map(x => house(x, 420, 0.8, true)).join('') + ghost(640, 420) + [110, 240, 370, 500].map((x, i) => house(x, 550, 0.8, true)).join('') + ghost(640, 550) + ghost(770, 550) + doc(900, 500, 0.9, -5, 5, [1]) + coins(1010, 560, 6, 0.9) + flag('id', 1100, 225, 0.9, 216) };
};
