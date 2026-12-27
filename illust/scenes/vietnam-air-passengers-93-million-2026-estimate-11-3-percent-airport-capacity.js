module.exports = (L, a) => { const { C } = L;
const terminal = `<path d="M560 500 V400 C700 340 960 340 1100 400 V500 Z" fill="#DCE4EE"/><path d="M540 404 C700 330 960 330 1120 404 L1120 388 C960 312 700 312 540 388 Z" fill="${C.navy}"/>` + [0,1,2,3,4,5].map(i => `<rect x="${585 + i * 84}" y="420" width="64" height="80" fill="#9FC0D8"/>`).join('');
return {
  body: L.clouds([[620, 190, 0.8], [980, 220, 0.9]]) + L.hills(440) + L.ground(500, '#C9CEC4') + terminal
    + L.plane(400, 230, 1.35) + L.person(150, 575, 1.05, C.navy) + L.person(230, 575, 1.05, C.teal) + L.person(310, 575, 1.05, C.red)
    + L.parcel(430, 575, 0.9) + L.flag('vn', 480, 330, 0.9, 189),
}; };
