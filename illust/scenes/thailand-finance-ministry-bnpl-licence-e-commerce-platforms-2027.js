module.exports = (L, a) => {
  const {C, floor, skyline, phone, doc, stamp, bank, parcel, flag} = L;
  const screen = `<rect x="-42" y="-84" width="84" height="50" rx="8" fill="${C.blue}"/>` + [0,1,2].map(i=>`<rect x="-42" y="${-20+i*30}" width="84" height="22" rx="5" fill="#E1E8F0"/><circle cx="-28" cy="${-9+i*30}" r="7" fill="${[C.teal,C.gold,C.red][i]}"/>`).join('') + `<rect x="-42" y="70" width="84" height="16" rx="8" fill="${C.navy}"/>`;
  return {
    body: skyline('th', 1000, 540, 0.9, '#D6C9B0') + floor(540) +
      phone(230, 440, 1.15, screen) + parcel(380, 540, 1, '#D9B26A') +
      bank(600, 540, 1) + doc(780, 500, 0.9, 6, 5, [2]) + stamp(860, 440, 0.8) +
      flag('th', 1060, 310, 0.8, 287.5),
  };
};
