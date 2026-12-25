module.exports = (L, a) => { const { C } = L;
const desk = `<path d="M330 500 Q600 440 870 500 L870 535 Q600 475 330 535 Z" fill="#8A6B4A"/>`;
return { body: L.skyline('th', 160, 490, 0.85, '#D6C9B0') + L.floor(490) + L.board(430, 130, 340, 210, [0.8, 0.76, 0.82, 0.55, 0.4, 0.3, 0.42], C.red) + [420, 510, 600, 690, 780].map(x => L.person(x, 495, 1, C.navy)).join('') + desk + L.person(560, 605, 1.15, C.teal) + L.person(640, 605, 1.15, C.gold) + L.doc(960, 440, 1, 5, 5, [1, 3]) + L.flag('th', 1085, 290, 0.95, 210) }; };
