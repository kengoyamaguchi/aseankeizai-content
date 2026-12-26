module.exports = (L, a) => { const { C } = L; return {
  body: L.hills(440) + L.ground(500, '#D8CDB6') + L.car(150, 560, 1.15, C.gray) + L.arrow(465, 500, 0.8, 'right', C.gold)
    + L.g(600, 560, 1.15, `<path d="M0 -18 V-58 H118 L132 -98 H186 L208 -58 L246 -50 V-18 Z" fill="${C.navy}"/><path d="M130 -60 L141 -90 H160 V-60 Z M168 -60 V-90 H181 L197 -60 Z" fill="#CFE0EE"/><rect x="0" y="-62" width="116" height="6" fill="#2A4A78"/><rect x="236" y="-46" width="10" height="9" fill="${C.gold}"/><g fill="#2A2F38"><circle cx="50" cy="-14" r="20"/><circle cx="200" cy="-14" r="20"/></g><g fill="#E8ECF1"><circle cx="50" cy="-14" r="8"/><circle cx="200" cy="-14" r="8"/></g>`) + L.doc(500, 300, 0.95, -4, 4, [1]) + L.stamp(720, 300, 0.8) + L.flag('th', 1060, 310, 1, 190),
}; };
