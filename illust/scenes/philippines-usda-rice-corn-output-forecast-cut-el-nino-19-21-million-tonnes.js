module.exports = (L, a) => { const { C } = L;
const rice = (x, y) => `<g transform="translate(${x},${y})"><path d="M0 0 Q-4 -40 -18 -66 M0 0 V-74 M0 0 Q4 -40 20 -64" stroke="#8A8C3C" stroke-width="5" fill="none"/><path d="M-18 -66 q-14 8 -14 26 M0 -74 q14 6 14 24 M20 -64 q14 8 13 24" stroke="#D9A93A" stroke-width="8" stroke-linecap="round" fill="none"/></g>`;
let r = ''; for (let i = 0; i < 9; i++) r += rice(70 + i * 72, 540);
return {
  sun: [1010, 160, 90], top: '#FBEBD0', bot: '#F2CF9A',
  body: L.hills(420, '#C2AE86') + L.ground(420, '#C9A96E')
    + '<path d="M700 470 L760 500 L740 550 L810 590 M760 500 L850 490 L900 530 M850 490 L880 450" stroke="#9E7A4C" stroke-width="5" fill="none"/>'
    + r + L.thermo(860, 390, 1, 0.85) + L.person(610, 470, 0.9, C.teal, '#D9A93A')
    + L.arrow(1080, 480, 1, 'down', C.red),
}; };
