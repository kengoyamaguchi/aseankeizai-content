module.exports = (L, a) => { const { C } = L; return {
  sun: [1080, 120, 50],
  body: L.clouds([[560, 140, 0.8], [900, 230, 0.6]]) + '<path d="M0 420 L90 300 L170 420 Z M140 420 L230 330 L300 420 Z" fill="#9DB4A8"/>' + L.skyline('vn', 900, 450, 0.8, '#CBD5E1') + L.ground(450, '#E3D3B0')
    + L.plane(680, 220, 1.3) + L.palm(110, 590, 1.1)
    + L.person(330, 590, 1.15, C.red, C.gold) + L.person(430, 590, 1.15, C.teal) + L.person(530, 590, 1.15, C.navy, C.gold)
    + '<g><rect x="575" y="530" width="44" height="58" rx="6" fill="#C0392B"/><path d="M587 530 V512 H607 V530" stroke="#5B6675" stroke-width="5" fill="none"/></g>'
    + '<path d="M760 590 V330" stroke="#5B6675" stroke-width="6"/>' + L.bars(790, 590, 200, [0.6, 0.72, 0.85], [C.gray, C.blue, C.navy], 230) + '<path d="M760 372 H1030" stroke="#C0392B" stroke-width="6" stroke-dasharray="16 10"/>',
}; };
