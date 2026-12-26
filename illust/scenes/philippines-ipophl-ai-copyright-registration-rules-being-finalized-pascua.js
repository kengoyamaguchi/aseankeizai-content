module.exports = (L, a) => { const { C } = L;
const brush = L.g(0, 0, 1, `<g transform="translate(330,300) rotate(24)"><rect x="-8" y="-110" width="16" height="130" rx="6" fill="#B98A5A"/><rect x="-11" y="18" width="22" height="22" fill="#A3ADC4"/><path d="M-11 40 L11 40 L0 78 Z" fill="${C.red}"/></g>`);
return { body: L.skyline('ph', 1000, 540, 0.75, '#CBD5E1') + L.floor(540) + L.person(200, 540, 1.3, C.navy) + brush + L.doc(560, 420, 1.35, -3, 7, [2, 5]) + L.stamp(700, 480, 0.9) + L.brain(850, 300, 1) + L.flag('ph', 1090, 330, 1, 210) }; };
