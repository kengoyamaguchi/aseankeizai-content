module.exports = (L, a) => { const { C } = L; return {
  body: L.skyline('id', 1030, 540, 0.95, '#CBD5E1') + L.floor(540)
    + L.bank(230, 540, 0.95) + L.arrow(640, 220, 0.75, 'down', C.red)
    + L.phone(490, 402, 1.15, `<rect x="-42" y="-84" width="84" height="46" rx="8" fill="${C.blue}"/><rect x="-42" y="-20" width="84" height="22" rx="5" fill="#E1E8F0"/><rect x="-42" y="12" width="84" height="22" rx="5" fill="#E1E8F0"/><rect x="-42" y="66" width="84" height="18" rx="9" fill="${C.navy}"/>`)
    + L.coins(690, 528, 9, 1) + L.arrow(780, 480, 0.5, 'right', C.gold) + L.coins(865, 528, 4, 1) + L.flag('id', 940, 340, 0.9, 222),
}; };
