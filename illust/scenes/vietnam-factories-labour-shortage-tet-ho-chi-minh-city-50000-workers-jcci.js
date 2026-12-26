module.exports = (L, a) => { const { C } = L;
const gap = (x) => L.g(x, 545, 1, `<g fill="none" stroke="${C.gray}" stroke-width="4" stroke-dasharray="7 7"><circle cx="0" cy="-86" r="18"/><path d="M-24 0 V-38 Q-24 -60 0 -60 Q24 -60 24 -38 V0 Z"/></g>`);
return {
  sun: [1070, 130, 46],
  body: L.skyline('vn', 930, 470, 0.8, '#CBD5E1') + L.ground(470, '#D8CDB6')
    + L.factory(80, 500, 1.6) + L.flag('vn', 1060, 290, 1, 180)
    + L.person(420, 545, 1, C.navy, '#FFFFFF') + L.person(500, 545, 1, C.navy, '#FFFFFF') + L.person(580, 545, 1, C.navy, '#FFFFFF')
    + gap(660) + gap(740) + gap(820) + gap(900),
}; };
