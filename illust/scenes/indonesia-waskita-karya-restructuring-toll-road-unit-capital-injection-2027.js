module.exports = (L, a) => { const { C } = L;
const road = `<path d="M0 560 C260 520 620 500 1200 505 V560 C640 560 300 590 0 630 Z" fill="#5B6472"/><path d="M0 594 C290 552 640 530 1200 532" stroke="#F7F4EE" stroke-width="5" stroke-dasharray="34 26" fill="none"/>`;
return {
  sun: [1090, 120, 46],
  body: L.skyline('id', 180, 480, 0.9, '#CBD5E1') + L.ground(480, '#B9C79A') + road
    + L.blocks(330, 480, [[0, 70, 170], [80, 56, 120]], '#A3ADC4') + L.coins(560, 470, 9, 1.05) + L.coins(640, 470, 5, 1.05)
    + L.arrow(790, 330, 0.8, 'right', C.gold) + L.doc(960, 330, 0.8, 6, 5) + L.magnifier(1040, 350, 0.8),
}; };
