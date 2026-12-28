module.exports = (L, a) => { const { C } = L; return {
  body: L.skyline('id', 1060, 540, 0.95, '#CBD5E1') + L.floor(540)
    + L.bank(230, 540, 1.15) + L.pie(560, 300, 110, 0.12, C.red)
    + L.bars(700, 540, 230, [0.4, 0.66, 0.8], [C.red, C.navy, C.navy], 280) + L.person(470, 540, 1, C.navy) + L.person(640, 540, 1, C.teal),
}; };
