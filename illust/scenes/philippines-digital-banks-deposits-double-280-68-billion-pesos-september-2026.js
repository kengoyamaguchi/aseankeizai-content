module.exports = (L, a) => { const { C } = L; return {
  body: L.skyline('ph', 60, 520, 0.7, '#D5CFC0') + L.ground(520, '#D8CDB6')
    + L.phone(400, 415, 1.1, `<circle cx="0" cy="-45" r="30" fill="${C.gold}"/><circle cx="0" cy="-45" r="20" fill="none" stroke="#FFF6E3" stroke-width="5"/><rect x="-36" y="10" width="72" height="14" rx="7" fill="${C.teal}"/><rect x="-36" y="38" width="72" height="14" rx="7" fill="#C9D2DE"/>`) + L.coins(600, 555, 3, 1.1) + L.coins(710, 555, 7, 1.1)
    + L.person(850, 565, 1.15, C.navy) + L.person(935, 565, 1.15, C.red) + L.flag('ph', 1080, 330, 1, 190),
}; };
