module.exports = (L, a) => { const { C } = L;
const tank = (x) => `<rect x="${x}" y="350" width="170" height="130" fill="#EEF2F6"/><path d="M${x} 350 Q${x + 85} 270 ${x + 170} 350 Z" fill="#D5DEE8"/><rect x="${x}" y="395" width="170" height="14" fill="${C.navy}"/>`;
return {
  sun: [1070, 125, 50],
  body: L.clouds([[620, 140, 0.9]]) + L.hills(400) + L.sea(420, [[90, 560, 90], [300, 590, 110]])
    + '<path d="M560 480 H1200 V630 H500 Z" fill="#C9B68A"/><path d="M440 478 H600 V492 H440 Z" fill="#7B8794"/><path d="M460 492 V560 M520 492 V560" stroke="#7B8794" stroke-width="8"/>'
    + L.lng(70, 480, 1.2) + tank(640) + tank(840)
    + L.crane(1090, 480, 1.2, C.red)
    + L.person(700, 570, 0.9, C.navy, C.gold) + L.person(770, 570, 0.9, C.teal, C.gold),
}; };
