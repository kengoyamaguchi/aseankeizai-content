module.exports = (L, a) => {
  const {C, skyline, floor, phone, doc, stamp, safe, coins, flag, candles} = L;
  return { body: skyline('vn', 1050, 540, 0.95, '#D3DBE5') + floor(540) + safe(180, 540, 1.1) + coins(320, 540, 5, 0.9) +
    phone(470, 380, 1.2, `<rect x="-42" y="-84" width="84" height="80" rx="6" fill="${C.deep}"/><path d="M-32 -30 L-14 -52 L4 -40 L32 -70" fill="none" stroke="#4FB386" stroke-width="5"/>` + [0, 1, 2].map(i => `<circle cx="-28" cy="${20 + i * 26}" r="8" fill="${[C.gold, C.teal, C.red][i]}"/><rect x="-12" y="${15 + i * 26}" width="52" height="10" rx="5" fill="#C9D1DC"/>`).join('')) +
    doc(730, 400, 1.3, -4, 6) + stamp(820, 480, 1) + flag('vn', 930, 300, 0.9, 266) };
};
