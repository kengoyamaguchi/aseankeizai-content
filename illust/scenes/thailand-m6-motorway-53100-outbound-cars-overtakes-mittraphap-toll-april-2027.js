module.exports = (L, a) => { const { C } = L; return {
  sun: [1060, 130, 52],
  body: L.clouds([[640, 150, 1], [860, 210, 0.7]]) + L.hills(400) + L.skyline('th', 170, 420, 0.8, '#CBD5E1') + L.ground(420)
    + '<path d="M0 455 H1200 V585 H0 Z" fill="#5B6675"/><path d="M0 520 H1200" stroke="#F7F1E6" stroke-width="5" stroke-dasharray="46 30"/><path d="M0 455 H1200 M0 585 H1200" stroke="#D9DEE5" stroke-width="7"/>'
    + L.car(250, 508, 0.52, C.navy) + L.car(500, 508, 0.52, C.red) + L.car(750, 508, 0.52, C.gold) + L.car(1000, 508, 0.52, C.teal)
    + L.car(380, 577, 0.52, '#8A97A8') + L.car(880, 577, 0.52, C.red)
    + L.flag('th', 1090, 260, 0.9, 178),
}; };
