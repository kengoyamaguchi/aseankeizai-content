module.exports = (L, a) => { const { C } = L; return {
  sun: [1100, 110, 46],
  body: L.clouds([[600, 120, 0.8], [900, 260, 0.7]]) + L.hills(440) + L.skyline('my', 950, 450, 0.8, '#CBD5E1') + L.ground(450, '#B9C1CB')
    + '<path d="M60 450 V350 Q250 270 520 350 V450 Z" fill="#F3E7D0"/><path d="M50 352 Q250 262 530 352 V366 Q250 280 50 366 Z" fill="#1F3A5F"/><path d="M90 390 H490 V430 H90 Z" fill="#9CC0D6"/>'
    + L.tower(600, 450, 0.7)
    + '<path d="M0 500 H1200 V600 H0 Z" fill="#5B6675"/><path d="M20 550 H1180" stroke="#F7F1E6" stroke-width="5" stroke-dasharray="46 30"/>'
    + L.plane(760, 160, 0.9) + L.plane(300, 190, 0.8) + L.plane(260, 535, 1.1) + L.plane(850, 535, 1.1),
}; };
