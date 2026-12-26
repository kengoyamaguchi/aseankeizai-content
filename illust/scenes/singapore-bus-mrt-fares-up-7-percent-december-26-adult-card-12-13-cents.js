module.exports = (L, a) => { const { C } = L; return {
  sun: [1070, 130, 44],
  body: L.skyline('sg', 760, 500, 0.8, '#D5CFC0') + L.ground(500, '#D8CDB6')
    + L.g(90, 550, 1, `<rect x="0" y="-150" width="330" height="128" rx="16" fill="${C.teal}"/><g fill="#CFE0EE"><rect x="20" y="-132" width="58" height="50" rx="5"/><rect x="88" y="-132" width="58" height="50" rx="5"/><rect x="156" y="-132" width="58" height="50" rx="5"/><rect x="262" y="-132" width="54" height="62" rx="5"/></g><rect x="222" y="-132" width="32" height="104" rx="4" fill="#A9C6CF"/><rect x="0" y="-62" width="220" height="8" fill="#FFF6E3"/><g fill="#2A2F38"><circle cx="70" cy="-20" r="24"/><circle cx="262" cy="-20" r="24"/></g><g fill="#E8ECF1"><circle cx="70" cy="-20" r="10"/><circle cx="262" cy="-20" r="10"/></g>`)
    + L.person(480, 565, 1.15, C.navy) + L.person(560, 565, 1.15, C.red) + L.coins(670, 555, 3, 1.1) + L.coins(770, 555, 5, 1.1) + L.arrow(720, 400, 0.8, 'up', C.red)
    + L.flag('sg', 1085, 310, 1, 190),
}; };
