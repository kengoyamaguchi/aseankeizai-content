module.exports = (L, a) => { const { C } = L;
const cane = (x) => L.g(x, 560, 1, `<g stroke="${C.dgreen}" stroke-width="9" stroke-linecap="round"><path d="M0 0 V-120"/><path d="M22 0 V-100"/></g><g fill="none" stroke="${C.green}" stroke-width="6" stroke-linecap="round"><path d="M0 -112 Q-24 -140 -42 -126 M0 -116 Q12 -150 34 -146 M22 -94 Q44 -118 58 -102 M0 -70 Q-20 -88 -34 -76"/></g>`);
return {
  sun: [1070, 130, 44],
  body: L.hills(440) + L.ground(500, '#D8CDB6') + cane(100) + cane(190) + cane(280) + L.arrow(400, 480, 0.75, 'right', C.gold)
    + L.factory(500, 530, 1.1) + L.pump(790, 550, 1.0) + L.car(900, 575, 0.75, C.navy) + L.flag('id', 1090, 310, 1, 190),
}; };
