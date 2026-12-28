module.exports = (L, a) => { const { C } = L; return {
  sun: [1050, 140, 72],
  body: L.hills(400) + L.skyline('id', 960, 430, 0.75, '#CBD5E1') + L.ground(430, '#C9A86A')
    + '<g stroke="#8A6A3A" stroke-width="5" fill="none"><path d="M60 500 L170 520 L240 490 L360 525 M170 520 L190 590 M360 525 L470 500 L560 530 M470 500 L450 580"/></g><g stroke="#B08B2E" stroke-width="6" stroke-linecap="round"><path d="M120 480 V440 M120 455 L104 440 M120 455 L136 440 M260 480 V440 M260 455 L244 440 M260 455 L276 440 M400 480 V440 M400 455 L384 440 M400 455 L416 440"/></g>'
    + L.thermo(620, 540, 1.1, 0.9) + L.person(760, 590, 1.1, C.teal, C.gold) + L.coins(900, 590, 6, 1.1),
}; };
