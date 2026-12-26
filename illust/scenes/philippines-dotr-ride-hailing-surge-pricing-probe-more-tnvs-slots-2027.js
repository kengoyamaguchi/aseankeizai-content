module.exports = (L, a) => { const { C } = L; return {
  sun: [1080, 120, 44],
  body: L.skyline('ph', 860, 450, 0.9, '#CBD5E1') + L.ground(450, '#B8BDC6')
    + L.phone(170, 420, 1.2, `<path d="M0 -70 C-26 -70 -36 -50 -36 -34 C-36 -10 0 24 0 24 C0 24 36 -10 36 -34 C36 -50 26 -70 0 -70 Z" fill="${C.red}"/><circle cx="0" cy="-36" r="13" fill="#FFFFFF"/><rect x="-42" y="60" width="84" height="20" rx="10" fill="${C.navy}"/>`)
    + L.person(310, 560, 1.05, C.teal) + L.car(510, 560, 0.95, C.navy) + L.car(780, 560, 0.95, C.gray) + L.magnifier(510, 330, 1) + L.flag('ph', 1040, 300, 1, 150),
}; };
