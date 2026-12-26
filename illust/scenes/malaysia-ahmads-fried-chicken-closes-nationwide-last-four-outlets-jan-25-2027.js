module.exports = (L, a) => { const { C } = L; return {
  body: L.hills(440) + L.ground(520, '#D8CDB6')
    + [0, 1, 2, 3].map(i => L.g(110 + i * 200, 530, 1, `<rect x="0" y="-150" width="160" height="150" fill="${i < 3 ? '#B9BCC4' : '#FFF6E3'}"/><path d="M-10 -150 H170 L156 -108 H4 Z" fill="${i < 3 ? C.gray : C.teal}"/><rect x="18" y="-92" width="124" height="92" fill="${i < 3 ? '#8E949F' : '#F3C96B'}"/>` + (i < 3 ? [0, 1, 2, 3, 4].map(k => `<rect x="18" y="${-86 + k * 18}" width="124" height="5" fill="#737A87"/>`).join('') : `<rect x="76" y="-92" width="6" height="92" fill="${C.navy}"/>`))).join('')
    + L.g(190, 340, 1, `<ellipse cx="0" cy="0" rx="58" ry="40" fill="#C98235"/><rect x="50" y="-9" width="62" height="18" rx="9" fill="#FFF6E3"/><circle cx="112" cy="-9" r="13" fill="#FFF6E3"/><circle cx="112" cy="10" r="13" fill="#FFF6E3"/>`)
    + L.arrow(560, 330, 0.8, 'down', C.red) + L.person(950, 575, 1.1, C.navy) + L.flag('my', 1060, 330, 1, 190),
}; };
