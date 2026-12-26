module.exports = (L, a) => { const { C } = L; return {
  sun: [1060, 130, 46],
  body: L.hills(440) + L.ground(500, '#D8CDB6')
    + L.g(150, 500, 1, `<path d="M0 0 L0 -90 Q230 -190 460 -90 L460 0 Z" fill="${C.navy}"/><path d="M20 -8 L20 -78 Q230 -165 440 -78 L440 -8 Z" fill="#BFD3E2"/><g stroke="${C.navy}" stroke-width="5"><path d="M90 -8 V-104 M160 -8 V-122 M230 -8 V-128 M300 -8 V-122 M370 -8 V-104"/></g><rect x="500" y="-6" width="300" height="6" fill="${C.gray}"/><g fill="none" stroke="${C.gold}" stroke-width="6" stroke-dasharray="16 12"><path d="M510 -10 L510 -85 Q650 -150 790 -85 L790 -10 Z"/></g>`)
    + L.plane(720, 200, 1.0) + L.magnifier(790, 440, 0.9) + L.person(250, 580, 1.0, C.teal) + L.person(330, 580, 1.0, C.red) + L.flag('vn', 1060, 310, 1, 190),
}; };
